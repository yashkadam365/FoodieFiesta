import express from "express"
import cors from "cors"
import "dotenv/config"
import connectDB from "./config/mongodb.js"
import { clerkMiddleware } from '@clerk/express'
import clerkWebhooks from "./controllers/ClerkWebhook.js"
import userRouter from "./routes/userRoutes.js"
import productRoutes from "./routes/productRoute.js" 
import orderRoutes from "./routes/orderRoutes.js"
import chatbotRoutes from "./routes/chatbotRoutes.js"

const port = process.env.PORT || 3000 // Define server port

await connectDB() // estabilish connection to the database

const app = express() // initialize express application
app.use(cors()) // enable Cross-Origin Resource sharing

app.use(express.static('public'));

// Middleware setup
app.use(express.json()) // Enable JSON request body parsing
app.use(clerkMiddleware())

// API to listen clerk webhooks
app.use("/api/clerk", clerkWebhooks)

// Define API routes
app.use('/api/user', userRouter) // Routes for User functionality
app.use('/api/products', productRoutes)
app.use('/api/order', orderRoutes)
app.use('/api/chat', chatbotRoutes) 


//Route endpoint to check API status
app.get('/', (req,res)=> res.send("API successfully connected"))


// Start the server
app.listen(port, ()=> console.log(`Server is running at http://localhost:${port}`))
