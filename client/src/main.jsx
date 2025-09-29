import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { ClerkProvider } from '@clerk/clerk-react'
import { CartProvider } from './components/CartContext.jsx'
import { OrderProvider } from './components/OrderContext.jsx' // Existing Import

import { ChatProvider } from './context/ChatContext.jsx' // ⬅️ NEW IMPORT for Chat

// Import your Publishable Key
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if (!PUBLISHABLE_KEY) {
  throw new Error('Missing Publishable Key')
}

createRoot(document.getElementById('root')).render(
  <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
  <BrowserRouter>
    <CartProvider>
      <OrderProvider>
        <ChatProvider> {/* ⬅️ NEW CHAT WRAPPER */}
          <App />
        </ChatProvider> {/* ⬅️ CLOSING CHAT TAG */}
      </OrderProvider> 
    </CartProvider>
  </BrowserRouter>
  </ClerkProvider>
)