// server/controllers/orderController.js

import Order from '../models/Order.js';
import Address from '../models/Address.js';

// Helper function to create a new order (used by your checkout logic)
export const createOrder = async (req, res) => {
    // req.user is set by your authMiddleware and req.auth() which gets the Clerk ID
    const userId = req.user._id; 
    const { items, amount, addressId, paymentMethod } = req.body;

    // Basic validation
    if (!items || !amount || !addressId || !paymentMethod) {
        return res.status(400).json({ success: false, message: "Missing required order fields." });
    }

    try {
        const newOrder = new Order({
            userId,
            items,
            amount,
            address: addressId, // Assumes frontend sends the ID of an existing Address document
            paymentMethod,
            // isPaid will be updated by your Stripe/payment webhook later
        });

        const savedOrder = await newOrder.save();
        res.status(201).json({ success: true, orderId: savedOrder._id, message: "Order successfully created." });

    } catch (error) {
        console.error("Error creating order:", error);
        res.status(500).json({ success: false, message: "Failed to process order creation." });
    }
};


// CORE CHATBOT FUNCTION: Fetch the user's order history
export const getOrderHistory = async (req, res) => {
    // The userId is available via your Clerk-integrated middleware
    const userId = req.user._id; 
    
    try {
        // Find orders for the authenticated user, sort by most recent date, and limit the history
        const orders = await Order.find({ userId: userId })
            .sort({ orderDate: -1 }) // Sort by newest first
            .limit(10); // Limit to the last 10 orders for context

        res.status(200).json({ success: true, data: orders });

    } catch (error) {
        console.error("Error fetching order history:", error);
        res.status(500).json({ success: false, message: "Could not retrieve user's order history." });
    }
};

// You will also need controllers for Address CRUD (Create/Read/Update/Delete) but we skip them for the MVP core.