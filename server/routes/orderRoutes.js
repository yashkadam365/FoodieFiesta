// server/routes/orderRoutes.js

import express from 'express';
import { createOrder, getOrderHistory } from '../controllers/orderController.js';
import authUser from '../middleware/authMiddleware.js'; // Import your authentication middleware

const router = express.Router();

// Route to place a new order (requires authentication)
// Maps to: POST /api/order/create
router.post('/create', authUser, createOrder);

// Route to fetch a user's order history (requires authentication)
// Maps to: GET /api/order/history
router.get('/history', authUser, getOrderHistory);

export default router;