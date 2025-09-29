// server/controllers/chatbotController.js (FINAL, WORKING FIX FOR GEMINI ROLES)

import { GoogleGenAI } from '@google/genai';
import ChatSession from '../models/ChatSession.js';
import Order from '../models/Order.js'; 
import Product from '../models/Product.js'; 
import mongoose from 'mongoose'; 

// --- CONFIGURATION ---
// FIX: Use LLM_API_KEY as renamed
const ai = new GoogleGenAI({ apiKey: process.env.LLM_API_KEY }); 
const model = 'gemini-2.5-flash'; 
const ORDER_HISTORY_LIMIT = 3; 

// Helper function remains the same (correct)
const getChatContext = async (userId) => {
    // ⬅️ FIX: Implement try...catch to prevent null return on Mongoose failure ⬅️
    try {
        // 1. Fetch Order History (This is where the crash usually occurs)
        const orders = await Order.find({ userId: userId })
            .sort({ orderDate: -1 })
            .limit(ORDER_HISTORY_LIMIT)
            .populate({
                path: 'items.product',
                model: 'Product',
                select: 'title price' 
            });

        // 2. Fetch Conversation History 
        let session = await ChatSession.findOne({ userId });
        if (!session) {
            session = await ChatSession.create({ userId, messages: [] });
        }
        
        // 3. Fetch Menu Data 
        const menu = await Product.find({ inStock: true }).select('title price category sizes');
        
        return { orders, messages: session.messages, menu, session };
    } catch (error) {
        // Log the Mongoose error for visibility
        console.error("MONGOOSE CONTEXT CRASH - RETURNING EMPTY DATA:", error);
        
        // ⬅️ CRITICAL FIX: Return a safe object with properties initialized as empty arrays/null ⬅️
        return { orders: [], messages: [], menu: [], session: null };
    }
};


export const handleChat = async (req, res) => {
    const { userId: clerkId } = req.auth(); 
    if (!clerkId) { return res.status(401).json({ success: false, message: "Authentication required." }); }
    const userId = clerkId; 
    const { userMessage } = req.body; 
    if (!userMessage) { return res.status(400).json({ success: false, message: "Message content is required." }); }

    try {
        // 1. SENTIMENT ANALYSIS (Logic remains the same)
        const sentimentPrompt = `Analyze the user message for sentiment. Classify it strictly as one of the following words: 'POSITIVE', 'NEGATIVE', or 'NEUTRAL'. Message: "${userMessage}"`;
        const sentimentResponse = await ai.models.generateContent({
            model: model, 
            contents: [{ role: 'user', parts: [{ text: sentimentPrompt }] }],
            config: { temperature: 0.1 },
        });
        const sentiment = sentimentResponse.text.trim().toUpperCase(); 
        
        // 2. FETCH CONTEXT DATA FROM MONGODB
        const { orders, messages, menu, session } = await getChatContext(userId);

        // --- 3. CONSTRUCT THE FINAL PROMPT ---
        let sentimentInstruction = "";
        if (sentiment === 'NEGATIVE') {
            sentimentInstruction = "The user's tone is NEGATIVE. Use an extremely empathetic, apologetic, and urgent tone. Prioritize solving their issue immediately.";
        } else if (sentiment === 'POSITIVE') {
            sentimentInstruction = "The user's tone is POSITIVE. Use an energetic, enthusiastic, and highly appreciative tone.";
        }

        // Full system instruction combined with context
        const combinedSystemContext = `You are FoodieFiesta, a helpful and efficient food delivery chatbot. 
        
        ${sentimentInstruction}
        
        Your ONLY purpose is to assist the user with questions related to ordering food, menu items, order history, and delivery.
        
        CRITICAL RULE: If the user asks a question about any topic outside of food, menu, or delivery (e.g., science, politics, history, coding), you MUST apologize and state: "That's a great question, but I am strictly limited to assisting with FoodieFiesta orders and menu items. Is there anything from our delicious menu I can help you with?" DO NOT answer the out-of-domain question.
        
        Your knowledge base includes:
        - CURRENT MENU (for new orders): ${JSON.stringify(menu)}
        - USER ORDER HISTORY (for personalized context): ${JSON.stringify(orders)}`;


        // c) Format Full Message History for Gemini API (CRITICAL FIX)
        const geminiMessages = messages
            // Filter out any stored system messages before mapping
            .filter(msg => msg.role !== 'system') 
            .map(msg => ({
                // ⬅️ FIX: Convert 'assistant' role to 'model'
                role: msg.role === 'assistant' ? 'model' : 'user',
                parts: [{ text: msg.content }]
            }));

        // Add the new user message
        geminiMessages.push({ role: 'user', parts: [{ text: userMessage }] });

        // --- 4. CALL GEMINI API ---
        const finalResponse = await ai.models.generateContent({
            model: model,
            contents: geminiMessages,
            config: {
                temperature: 0.4, 
                // ⬅️ FIX: Pass system instruction via the config object
                systemInstruction: combinedSystemContext,
            },
        });

        const botResponse = finalResponse.text.trim();

        // 5. SAVE HISTORY TO MONGODB 
        session.messages.push({ role: 'user', content: userMessage });
        session.messages.push({ role: 'assistant', content: botResponse });
        await session.save();

        // SUCCESS: Send 200 response
        res.status(200).json({ success: true, response: botResponse });

    } catch (error) {
        // FIX 3: Catch block now immediately logs, sends error, and returns
        console.error("CRITICAL CHATBOT API CRASH (Gemini API Error):", error); 
        
        // This stops the execution flow immediately
        return res.status(500).json({ success: false, message: "Internal Server Error: AI service failed." });
    }
};