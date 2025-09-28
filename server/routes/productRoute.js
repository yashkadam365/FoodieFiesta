import express from 'express';
// Import only the functions we created
import { getProducts, getProductById } from '../controllers/productController.js'; 

const router = express.Router();

// Route to get the entire menu (your main food listing page)
// Maps to: GET /api/products
router.get('/', getProducts);

// Route to get details for a specific item
// Maps to: GET /api/products/:id
router.get('/:id', getProductById);

export default router;

// Remember to update your main server.js:
// import productRoutes from './routes/productRoute.js';
// app.use('/api/products', productRoutes);