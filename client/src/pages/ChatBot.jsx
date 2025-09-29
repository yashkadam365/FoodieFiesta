// client/src/components/ChatBot.jsx

import React, { useState, useEffect, useRef } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/autoplay'; 
// Import required modules
import { Autoplay } from 'swiper/modules';

// ⬅️ NEW IMPORTS FOR API AND STATE MANAGEMENT
import { useChat } from '../context/ChatContext'; // To access sendMessage, messages, isThinking
import { useUser } from '@clerk/clerk-react'; // To get the user ID
import axios from 'axios'; // To fetch the menu data
// ⬅️ END NEW IMPORTS


// ➡️ NEW ASYNCHRONOUS MENU PREPARATION LOGIC
const useMenuCarouselItems = () => {
    const [menuItems, setMenuItems] = useState([]);
    
    useEffect(() => {
        const fetchCarouselData = async () => {
            try {
                // ⬅️ FIXED: Use full backend URL like in Menu component
                const response = await axios.get('http://localhost:3000/api/products'); 
                const products = response.data;

                const categoriesToShow = ["Curry", "Pizza", "Deserts", "Drinks"];
                const filteredItems = [];
                const usedCategories = new Set();

                // Logic to select one item per category for the carousel
                for (const product of products) {
                    if (categoriesToShow.includes(product.category) && !usedCategories.has(product.category)) {
                        // ⬅️ FIXED: Process image path like in Menu component
                        const rawImagePath = product.images && product.images.length > 0 ? product.images[0] : null;
                        
                        let processedImage = null;
                        if (rawImagePath) {
                            let cleanPath = rawImagePath.replace(/^\/+/, ''); // Remove leading slashes
                            
                            // If path doesn't start with 'images/', add it
                            if (!cleanPath.startsWith('images/')) {
                                cleanPath = `images/${cleanPath}`;
                            }
                            
                            processedImage = `/${cleanPath}`; // Final: /images/product_1.png
                        }
                        
                        const prices = product.price ? Object.values(product.price) : [0];
                        const price = prices.length > 0 ? `$${Math.min(...prices).toFixed(2)}` : 'Price N/A';

                        filteredItems.push({
                            name: product.title,
                            price: price,
                            image: processedImage,
                            category: product.category,
                        });
                        usedCategories.add(product.category);
                    }
                    if (filteredItems.length === categoriesToShow.length) break;
                }
                setMenuItems(filteredItems);

            } catch (error) {
                console.error("Failed to fetch carousel menu items:", error);
            }
        };

        fetchCarouselData();
    }, []);
    
    return menuItems;
};
// ⬅️ END NEW LOGIC


const ChatBot = () => {
  // ⬅️ Use the new API-driven context for state and methods
  const { messages, isThinking, sendMessage } = useChat(); 
  const { isSignedIn, isLoaded, user } = useUser();
  const carouselItems = useMenuCarouselItems(); // Load menu items via hook

  const [inputText, setInputText] = useState('');
  
  const messagesEndRef = useRef(null);
  
  // Track user interaction for conditional carousel display
  // We check if messages length is greater than 1 (initial welcome message + user messages)
  const [hasUserInteracted, setHasUserInteracted] = useState(false); 
  
  // Check if there are only initial messages (welcome message)
  const isOnlyInitialMessage = messages.length <= 1; 


  // Auto scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
      scrollToBottom();
  }, [messages]);


  // Handle sending messages
  const handleSend = () => {
    // Check if user is logged in and message is valid
    if (inputText.trim() === '' || isThinking || !isSignedIn || !user) return; 

    // Set interaction state on first send
    if (!hasUserInteracted) {
      setHasUserInteracted(true);
    }
    
    // ➡️ USE THE CONTEXT'S sendMessage
    sendMessage(inputText, user.id); 

    setInputText('');
  };

  // Handle enter key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };


  // Component for the Autoscrolling Menu Carousel (Update Image Source)
  const MenuCarousel = () => (
    <div className="flexCenter my-4"> 
      <div className="max-w-full w-[calc(100%-1rem)] sm:max-w-lg md:max-w-xl p-3"> 
        <h4 className="font-bold mb-3 text-gray-700">🍜 Featured Menu Items</h4>
        <Swiper
          modules={[Autoplay]}
          spaceBetween={15}
          slidesPerView={1.2}
          loop={true}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: {
              slidesPerView: 2.5,
              spaceBetween: 20,
            },
          }}
          className="mySwiper"
        >
          {carouselItems.map((item, index) => (
            <SwiperSlide key={index}>
              <div 
                className="bg-white p-2 rounded-xl shadow-sm cursor-pointer hover:shadow-md transition-all h-full"
                onClick={() => setInputText(`I want to order ${item.name}`)}
              >
                {/* ➡️ FIXED: Use processed image path */}
                {item.image && (
                    <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-24 object-cover rounded-lg mb-2"
                        onError={(e) => {
                            console.log('ChatBot image failed to load:', item.image);
                            e.target.style.display = 'none'; // Hide broken image
                        }}
                    />
                )}
                <div className="text-sm font-semibold text-gray-800 line-clamp-2">{item.name}</div>
                <div className="text-xs font-bold text-solid mt-1">{item.price}</div>
                <div className="text-xs text-gray-500">{item.category}</div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <p className="text-xs text-gray-400 mt-3">Tap an item to pre-fill your message!</p>
      </div>
    </div>
  );


  return (
    <div className="min-h-screen bg-[color:var(--color-primary)] py-8">
      <div className="max-padd-container">
        {/* Header (removed H1 tag per previous request) */}
        <div className="text-center mb-8">
        </div>

        {/* Chat Container */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Chat Header */}
          <div className="bg-solid text-white p-6 flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-solidTwo rounded-full flex justify-center items-center">
                <span className="text-2xl">🤖</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">FoodieBot</h3>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  <span className="text-sm">Online & Ready to Help</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm opacity-90">Response time: ~2 sec</p>
            </div>
          </div>

          {/* Messages Area */}
          <div className="h-[500px] overflow-y-auto p-6 space-y-4 bg-white">
            
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl shadow-sm ${
                    message.role === 'user'
                      ? 'bg-solid text-white rounded-br-sm'
                      : 'bg-white text-gray-800 rounded-bl-sm border border-gray-200'
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.content}</p>
                </div>
              </div>
            ))}
            
            {/* Conditional Carousel Display */}
            {isOnlyInitialMessage && !hasUserInteracted && <MenuCarousel />}

            {/* Typing Indicator */}
            {isThinking && ( // ➡️ Use isThinking from the context
              <div className="flex justify-start">
                <div className="bg-white text-gray-800 px-4 py-3 rounded-2xl rounded-bl-sm border border-gray-200 shadow-sm">
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-6 bg-white border-t border-gray-200">
            <div className="flex justify-between items-center space-x-4">
              <input
                type="text"
                placeholder={isSignedIn ? "Type your message here..." : "Please sign in to chat"}
                className="flex-grow px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-solid transition-colors text-sm"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={isThinking || !isSignedIn} // ➡️ Disable if thinking or not signed in
              />
              <button
                onClick={handleSend}
                disabled={inputText.trim() === '' || isThinking || !isSignedIn}
                className="bg-solid hover:bg-solidOne disabled:bg-gray-400 text-white px-6 py-3 rounded-xl font-medium transition-colors shadow-lg disabled:cursor-not-allowed flex justify-center items-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              Press Enter to send • Try: "Show me the menu" or "I want a pizza"
            </p>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="max-w-4xl mx-auto mt-6">
          <div className="flex justify-center flex-wrap gap-3">
            {['Show Menu', 'Popular Items', 'Today\'s Special', 'Order Status'].map((action) => (
              <button
                key={action}
                onClick={() => setInputText(action)}
                className="btn-outline hover:btn-solid transition-all"
              >
                {action}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;