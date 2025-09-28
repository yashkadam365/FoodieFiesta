// server/routes/chatbotRoutes.js

import express from 'express';
import { handleChat } from '../controllers/chatbotController.js';
import authMiddleware from '../middleware/authMiddleware.js'; // Use the correct import name

const router = express.Router();

// Route for the main chat interaction. Requires authentication to get userId.
// Maps to: POST /api/chat/message
router.post('/message', authMiddleware, handleChat);

export default router;