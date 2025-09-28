// server/models/Product.js (ADJUSTED)

import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
    // MATCHES: title
    title: { 
        type: String, 
        required: true 
    },
    description: { 
        type: String, 
        required: true 
    },
    // MATCHES: price: { H: 5, F: 10 } (Object)
    price: { 
        type: mongoose.Schema.Types.Mixed, // Use Mixed for flexible price object structure
        required: true 
    }, 
    // MATCHES: sizes: ["H", "F"] (Array of Strings) - NOTE: This was previously a String
    sizes: { 
        type: [String], // Changed to Array of Strings for better modeling
        required: true 
    },
    // MATCHES: images: [product_1, product_5, ...] (Array of Strings)
    images: { 
        type: [String], // Changed to Array of Strings
        required: true 
    }, 
    category: { 
        type: String, 
        required: true 
    },
    type: {
        type: String, 
        required: true 
    },
    popular: { 
        type: Boolean, 
        default: false 
    },
    inStock: { 
        type: Boolean, 
        default: true 
    },
    date: {
        type: Number,
    }
}, { timestamps: true });

const Product = mongoose.model("Product", ProductSchema);

export default Product;