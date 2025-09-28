// server/models/ChatSession.js

import mongoose from 'mongoose';

const MessageSchema = new mongoose.Schema({
    role: { 
        type: String, 
        enum: ['user', 'assistant', 'system'], // Standard roles for LLM APIs
        required: true 
    },
    content: { 
        type: String, 
        required: true 
    },
    timestamp: { 
        type: Date, 
        default: Date.now 
    }
});

const ChatSessionSchema = new mongoose.Schema({
    // Links the chat session to the user's Clerk ID
    userId: { 
        type: String, 
        required: true, 
        unique: true // Ensures only one active session is needed per user
    }, 
    messages: [MessageSchema],
    // We can skip a separate sessionId for an MVP; userId is sufficient.
}, { timestamps: true });

const ChatSession = mongoose.model("ChatSession", ChatSessionSchema);

export default ChatSession;