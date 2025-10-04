# FoodieFiesta 🍕

A modern full-stack food delivery platform with AI-powered customer support, built with React and Node.js.

## ✨ Features

### 🛒 Core Functionality
- **Browse Menu** - Explore food items with categories, images, and detailed descriptions
- **Smart Cart** - Add items with size selection and quantity management
- **Order Management** - Place orders with delivery address and payment method selection
- **Order History** - Track past orders and order status
- **User Authentication** - Secure sign-up/sign-in with Clerk

### 🤖 AI-Powered Support
- **Intelligent Chatbot** - AI assistant powered by Google Gemini
- **Context-Aware** - Bot knows your order history and menu details
- **Sentiment Analysis** - Personalized responses based on user tone
- **Domain-Focused** - Specialized for food delivery assistance only

### 💳 Payment & Delivery
- **Stripe Integration** - Secure payment processing
- **Address Management** - Save and manage delivery addresses
- **Order Tracking** - Real-time order status updates

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern React with latest features
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Clerk** - Authentication and user management
- **Axios** - HTTP client for API requests
- **Swiper** - Touch slider components

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Google Gemini AI** - Large language model for chatbot
- **Stripe** - Payment processing
- **Cloudinary** - Image management
- **Clerk** - User authentication and webhooks

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB database
- Clerk account for authentication
- Google AI API key for chatbot
- Stripe account for payments
- Cloudinary account for images

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/foodiefiesta.git
   cd foodiefiesta
   ```

2. **Install server dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install client dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Environment Setup**

   Create `.env` file in the server directory:
   ```env
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key
   LLM_API_KEY=your_google_ai_api_key
   STRIPE_SECRET_KEY=your_stripe_secret_key
   CLOUDINARY_CLOUD_NAME=your_cloudinary_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_secret
   ```

   Create `.env` file in the client directory:
   ```env
   VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   ```

5. **Seed the database**
   ```bash
   cd server
   npm run seed
   ```

6. **Start the development servers**

   Terminal 1 (Server):
   ```bash
   cd server
   npm run server
   ```

   Terminal 2 (Client):
   ```bash
   cd client
   npm run dev
   ```

7. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000

## 📁 Project Structure

```
foodiefiesta/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── context/        # React context providers
│   │   └── assets/         # Static assets
│   └── package.json
├── server/                 # Node.js backend
│   ├── controllers/        # Business logic
│   ├── models/            # Database schemas
│   ├── routes/            # API endpoints
│   ├── middleware/        # Custom middleware
│   ├── config/            # Configuration files
│   └── data/              # Seed data
└── README.md
```

## 🔗 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID

### Orders
- `POST /api/order/create` - Create new order
- `GET /api/order/history` - Get user order history

### Chat
- `POST /api/chat/message` - Send message to AI chatbot

### Users
- `GET /api/user` - Get user profile

## 🤖 AI Chatbot Features

The integrated chatbot provides:
- **Menu Assistance** - Help with food selection and recommendations
- **Order Support** - Information about past orders and order status
- **Personalized Service** - Responses tailored to user sentiment
- **Context Awareness** - Remembers conversation history
- **Domain Restriction** - Focused only on food delivery topics

## 🔒 Authentication

User authentication is handled by Clerk, providing:
- Social login options
- Email/password authentication
- User profile management
- Secure session handling
- Webhook integration for user events

## 💾 Database Schema

### Key Models
- **User** - User profiles with cart data
- **Product** - Food items with pricing and categories
- **Order** - Order details with items and delivery info
- **Address** - User delivery addresses
- **ChatSession** - AI conversation history

## 🚀 Deployment

### Backend Deployment
1. Deploy to platforms like Heroku, Railway, or DigitalOcean
2. Set environment variables
3. Ensure MongoDB connection
4. Configure Clerk webhooks

### Frontend Deployment
1. Build the React app: `npm run build`
2. Deploy to Vercel, Netlify, or similar platforms
3. Set environment variables
4. Update API base URL for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request


## 🙏 Acknowledgments

- Google Gemini AI for intelligent chatbot capabilities
- Clerk for seamless authentication
- Stripe for secure payment processing
- MongoDB for flexible data storage
- React and Node.js communities for excellent documentation


---

