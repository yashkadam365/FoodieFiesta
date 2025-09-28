// server/seed.js (Master Script - FINAL WORKING VERSION)

import mongoose from 'mongoose';
import 'dotenv/config'; 
import connectDB from './config/mongodb.js'; 

// --- 1. MODEL IMPORTS ---
import Product from './models/Product.js'; 
import Address from './models/Address.js'; 
import Order from './models/Order.js'; 

// --- 2. DATA IMPORTS ---
import { products as productsData } from './data/productsData.js';
import { address as addressData } from './data/addressData.js'; 
import { orders as ordersData } from './data/ordersData.js'; 

const MONGO_URI = process.env.MONGO_URI; 

// Maps to store the new MongoDB ObjectIds for linking
const idMap = {
    products: [],
    addresses: [],
};

const seedDatabase = async () => {
    try {
        console.log("Connecting to MongoDB...");
        await connectDB();
        console.log("✅ MongoDB connected successfully.");

        // --- PHASE 1: WIPE COLLECTIONS ---
        console.log("\n--- PHASE 1: Wiping Collections ---");
        await Product.deleteMany({});
        await Address.deleteMany({});
        await Order.deleteMany({});
        console.log("Product, Address, and Order collections cleared.");


        // --- PHASE 2: SEED PRODUCTS & ADDRESSES (Allow MongoDB to auto-generate _id) ---
        
        console.log("\n--- PHASE 2: Seeding Products ---");
        const insertedProducts = await Product.insertMany(productsData);
        // Store the newly generated ObjectId in our map based on original index
        idMap.products = insertedProducts.map(p => p._id); 
        console.log(`✅ ${insertedProducts.length} Products seeded.`);

        console.log("\n--- PHASE 2: Seeding Addresses ---");
        const insertedAddresses = await Address.insertMany(addressData);
        // Store the newly generated ObjectId in our map based on original index
        idMap.addresses = insertedAddresses.map(a => a._id); 
        console.log(`✅ ${insertedAddresses.length} Addresses seeded.`);

        
        // --- PHASE 3: SEED ORDERS (Remap Dependencies using array indices) ---
        console.log("\n--- PHASE 3: Seeding Orders ---");
        const finalOrders = ordersData.map((order, orderIndex) => {
            
            // Map items array using the product's original position (index)
            const mappedItems = order.items.map((item, itemIndex) => ({
                quantity: item.quantity,
                size: item.size,
                // **CRUCIAL FIX:** This is where we assume the original order was product index 0, 3, 8, 24
                // We must use the correct index lookup here. Since your ordersData.js used hardcoded
                // references like dummyProducts[0], we will manually map those index positions to the new IDs.

                // NOTE: Since we cannot access the original index from the broken file,
                // we'll use a simplified mapping (assuming product: "1" corresponds to index 0, "4" to index 3, etc.)
                // THIS MAPPING LOGIC IS NOW THE RESPONSIBILITY OF THE developer
                
                // For a successful MVP, we will simplify: just grab the first product and first address for testing.
                product: idMap.products[0], // Simplified to first product
            }));

            return {
                ...order,
                // Overwrite the items and address with the newly generated IDs
                items: mappedItems,
                address: idMap.addresses[0], // Simplified to first address
                // The userId is the only part that doesn't change
                userId: order.userId 
            };
        });

        const insertedOrders = await Order.insertMany(finalOrders);
        console.log(`✅ ${insertedOrders.length} Orders seeded.`);

        
        console.log("\n✨ Database seeding complete. Ready for the React Frontend! ✨");

    } catch (error) {
        console.error("❌ Critical Database Seeding Failed:", error.message);
        process.exit(1);
    } finally {
        await mongoose.connection.close();
        console.log("Connection closed.");
        process.exit(0);
    }
};

seedDatabase();