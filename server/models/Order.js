// server/models/Order.js

import mongoose from 'mongoose';

const OrderSchema = new mongoose.Schema({
    // Store the Clerk userId as the string ID
    userId: { type: String, required: true, ref: "User" }, 
    items: [
        {
            // Note: Since you're not building an Admin Panel, saving the basic product details (like name/price) here 
            // instead of just the product ID is often better for history/analytics. We stick to your schema's ref structure.
            product: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "Product" }, 
            quantity: { type: Number, required: true },
            size: { type: String, required: true },
        }
    ],
    amount: { type: Number, required: true },
    // Store the address ID as a string ID
    address: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "Address" },
    status: { type: String, default: "Order Placed" },
    paymentMethod: { type: String, required: true },
    isPaid: { type: Boolean, default: false },
    orderDate: { type: Date, default: Date.now } // Add default date for simpler order creation
}, { timestamps: true });

const Order = mongoose.model("Order", OrderSchema);

export default Order;