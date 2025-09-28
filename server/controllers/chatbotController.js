// server/controllers/chatbotController.js

import { GoogleGenAI } from '@google/genai';
import ChatSession from '../models/ChatSession.js';
import Order from '../models/Order.js'; 
import Product from '../models/Product.js'; 
import mongoose from 'mongoose'; // Needed for .populate()

// --- CONFIGURATION ---
// Initialize Gemini Client
// Assumes GEMINI_API_KEY is set in your .env file
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const model = 'gemini-2.5-flash'; 
const ORDER_HISTORY_LIMIT = 3; 

// Helper function to fetch necessary context from MongoDB
const getChatContext = async (userId) => {
    // 1. Fetch Order History (for personalization)
    const orders = await Order.find({ userId })
        .sort({ orderDate: -1 }) // Most recent orders first
        .limit(ORDER_HISTORY_LIMIT)
        // Populate the product details for the LLM to read better data
        .populate({
            path: 'items.product',
            model: Product,
            select: 'title price' // Only fetch essential product info
        });

    // 2. Fetch Conversation History (for chat memory)
    let session = await ChatSession.findOne({ userId });
    if (!session) {
        session = await ChatSession.create({ userId, messages: [] });
    }
    
    // 3. Fetch Menu Data (for general food questions)
    const menu = await Product.find({ inStock: true }).select('title price category sizes');
    
    return { orders, messages: session.messages, menu, session };
};


export const handleChat = async (req, res) => {
    // req.user is available via authMiddleware (Clerk ID is in req.user._id)
    const userId = req.user._id; 
    const { userMessage } = req.body; 
    
    if (!userMessage) {
        return res.status(400).json({ success: false, message: "Message content is required." });
    }

    try {
        // 1. SENTIMENT ANALYSIS (Separate, simple call for classification)
        const sentimentPrompt = `Analyze the user message for sentiment. Classify it strictly as one of the following words: 'POSITIVE', 'NEGATIVE', or 'NEUTRAL'. Message: "${userMessage}"`;

        const sentimentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash', 
            contents: [{ role: 'user', parts: [{ text: sentimentPrompt }] }],
            config: {
                temperature: 0.1, // Low temperature for consistent classification
            },
        });
        
        const sentiment = sentimentResponse.text.trim().toUpperCase(); 
        
        // 2. FETCH CONTEXT DATA FROM MONGODB
        const { orders, messages, menu, session } = await getChatContext(userId);

        // --- 3. CONSTRUCT THE FINAL PROMPT ---

        // a) Sentiment-based instruction
        let sentimentInstruction = "";
        if (sentiment === 'NEGATIVE') {
            sentimentInstruction = "The user's tone is NEGATIVE. Use an extremely empathetic, apologetic, and urgent tone. Prioritize solving their issue immediately.";
        } else if (sentiment === 'POSITIVE') {
            sentimentInstruction = "The user's tone is POSITIVE. Use an energetic, enthusiastic, and highly appreciative tone.";
        }

        // b) Combine Contexts for LLM System Instruction
        const systemInstruction = `You are FoodieFiesta, a helpful and efficient food delivery chatbot. 
        ${sentimentInstruction}
        
        Your knowledge base includes:
        - CURRENT MENU (for new orders): ${JSON.stringify(menu)}
        - USER ORDER HISTORY (for personalized context): ${JSON.stringify(orders)}`;

        // c) Format Full Message History for Gemini API
        // Gemini's API uses { role: 'user', parts: [{ text: '...' }] } structure
        const geminiMessages = messages.map(msg => ({
            role: msg.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: msg.content }]
        }));

        // Add the new user message
        geminiMessages.push({ role: 'user', parts: [{ text: userMessage }] });

        // Add System Instruction as the first message
        // System instructions are best applied as the first message in the contents array
        geminiMessages.unshift({ role: 'system', parts: [{ text: systemInstruction }] });

        // --- 4. CALL GEMINI API (Final Response Generation) ---
        const finalResponse = await ai.models.generateContent({
            model: model,
            contents: geminiMessages,
            config: {
                temperature: 0.4, // Slightly higher for conversational fluency
            },
        });

        const botResponse = finalResponse.text.trim();

        // --- 5. SAVE HISTORY TO MONGODB ---
        session.messages.push({ role: 'user', content: userMessage });
        session.messages.push({ role: 'assistant', content: botResponse });
        
        await session.save();

        res.status(200).json({ success: true, response: botResponse });

    } catch (error) {
        console.error("Critical Chatbot Error:", error);
        res.status(500).json({ success: false, message: "An error occurred while generating the AI response." });
    }
};