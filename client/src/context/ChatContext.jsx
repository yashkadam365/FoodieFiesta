// client/src/context/ChatContext.jsx

import React, { createContext, useContext, useState } from 'react';
import axios from 'axios';
import { useUser, useAuth } from '@clerk/clerk-react';

const ChatContext = createContext();

export const useChat = () => useContext(ChatContext);

// ⬅️ FIX: Define the initial welcome message
const initialWelcomeMessage = {
    role: 'assistant',
    content: "Hi! Welcome to FoodieBot! 🤖 I'm here to help you order food. Ask me about the menu or your orders!",
    timestamp: new Date().toISOString(), // Use ISO string for consistency
};

export const ChatProvider = ({ children }) => {
    // ⬅️ FIX: Initialize state with the welcome message
    const [messages, setMessages] = useState([initialWelcomeMessage]);
    const [isThinking, setIsThinking] = useState(false);
    
    const { getToken } = useAuth();
    const { user, isLoaded } = useUser();

    const sendMessage = async (userMessage) => {
        // Essential check: must be signed in and message must not be empty
        if (!userMessage.trim() || !isLoaded || !user) return;

        const token = await getToken();
        
        const userId = user.id; // Get the Clerk ID for personalization

        // 1. Optimistically add user message to history
        const userMsgObj = { role: 'user', content: userMessage };
        setMessages(prev => [...prev, userMsgObj]);
        setIsThinking(true);
        
        try {
            // 2. ⬅️ FIXED: Use full backend URL
            const res = await axios.post('http://localhost:3000/api/chat/message', {
                userMessage: userMessage,
                userId: userId 
            }, {
                // ⬅️ CRITICAL: Attach the JWT to the Authorization header
                headers: {
                    Authorization: `Bearer ${token}`, 
                },
            });

            const botResponse = res.data.response;

            // 3. Add bot response to history
            const botMsgObj = { role: 'assistant', content: botResponse };
            setMessages(prev => [...prev, botMsgObj]);

        } catch (error) {
            console.error("Chat API Error:", error);
            const errorMsg = "Sorry, I'm having trouble connecting right now. Please check your server and API key.";
            setMessages(prev => [...prev, { role: 'assistant', content: errorMsg }]);

        } finally {
            setIsThinking(false);
        }
    };
    
    const clearChat = () => setMessages([initialWelcomeMessage]); // Reset to welcome message

    return (
        <ChatContext.Provider value={{ messages, isThinking, sendMessage, clearChat }}>
            {children}
        </ChatContext.Provider>
    );
};