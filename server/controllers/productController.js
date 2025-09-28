import Product from '../models/Product.js'; 
// If using CommonJS (require): const Product = require('../models/Product');

// 1. GET /api/products (Fetch All Products)
export const getProducts = async (req, res) => {
    try {
        const products = await Product.find({ inStock: true });
        res.status(200).json(products);
    } catch (error) {
        // Log the error for debugging but send a generic message to the client
        console.error("Error fetching all products:", error);
        res.status(500).json({ message: 'Failed to retrieve product list.' });
    }
};

// 2. GET /api/products/:id (Fetch Single Product)
export const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        
        if (!product) {
            return res.status(404).json({ message: 'Product not found.' });
        }
        
        res.status(200).json(product);
    } catch (error) {
        console.error(`Error fetching product ID ${req.params.id}:`, error);
        res.status(500).json({ message: 'Failed to retrieve product details.' });
    }
};

// Skip create, update, and delete functions as you are not building an admin panel.