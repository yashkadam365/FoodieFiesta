import React, { useState, useEffect, useRef } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/autoplay'; 
// Import required modules
import { Autoplay } from 'swiper/modules';

// CORRECTED IMPORT PATH
import { dummyProducts } from '../assets/data'; 

// Prepare menu items using dummy products
const prepareMenuItems = () => {
    // Get unique categories and filter products to show one per category
    const categoriesToShow = ["Curry", "Pizza", "Deserts", "Drinks"]; // Added Drinks for more variety
    const filteredItems = [];
    const usedCategories = new Set();

    for (const product of dummyProducts) {
        // Find the first product for each desired category
        if (categoriesToShow.includes(product.category) && !usedCategories.has(product.category)) {
            // Get the image path (the imported variable)
            const image = product.images && product.images.length > 0 ? product.images[0] : null;
            
            // Get the minimum price available (e.g., $5.00 from {H: 5, F: 10})
            const prices = product.price ? Object.values(product.price) : [0];
            const price = prices.length > 0 ? `$${Math.min(...prices).toFixed(2)}` : 'Price N/A';

            filteredItems.push({
                name: product.title,
                price: price,
                image: image,
                category: product.category,
            });
            usedCategories.add(product.category);
        }
        if (filteredItems.length === categoriesToShow.length) break;
    }
    return filteredItems;
};

const carouselItems = prepareMenuItems();


const ChatBot = () => {
  const initialMessage = {
    id: 1,
    text: "Hi! Welcome to FoodieBot! 🍔 I'm here to help you order delicious food. What can I get started for you today?",
    sender: 'bot',
    timestamp: new Date()
  };

  const [messages, setMessages] = useState([initialMessage]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  
  // Track user interaction for conditional carousel display
  const [hasUserInteracted, setHasUserInteracted] = useState(false); 
  
  // Check if there's only the initial bot message
  const isOnlyInitialMessage = messages.length === 1 && messages[0].id === initialMessage.id;


  // Auto scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Handle sending messages
  const handleSend = () => {
    if (inputText.trim() === '') return;

    // Set interaction state on first send
    if (!hasUserInteracted) {
      setHasUserInteracted(true);
    }

    // Add user message
    const userMessage = {
      id: Date.now(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate bot response with delay
    setTimeout(() => {
      const botResponse = generateBotResponse(inputText);
      const botMessage = {
        id: Date.now() + 1,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  // Simple bot response logic
  const generateBotResponse = (userInput) => {
    const input = userInput.toLowerCase();
    
    if (input.includes('burger') || input.includes('cheese')) {
      return "Great choice! 🍔 Our Classic Cheese Burger is one of our bestsellers. Would you like to add fries and a drink to make it a combo meal?";
    } else if (input.includes('pizza')) {
      return "Awesome! 🍕 We have Margherita, Pepperoni, and Veggie Supreme pizzas. Which one catches your fancy?";
    } else if (input.includes('menu')) {
      return "Here are our popular items:\n🍔 Burgers\n🍕 Pizzas\n🍟 Sides\n🥤 Beverages\n🍰 Desserts\n\nWhat category interests you?";
    } else if (input.includes('hello') || input.includes('hi')) {
      return "Hello there! 👋 Ready to order some delicious food? Just tell me what you're craving!";
    } else {
      return "I'd love to help you with that! 😊 Could you tell me more about what you'd like to order, or would you like to see our menu?";
    }
  };

  // Handle enter key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Component for the Autoscrolling Menu Carousel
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
                {/* Rendering the imported image */}
                {item.image && (
                    <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-24 object-cover rounded-lg mb-2" 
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
    // REMOVED JSX comment from here
    <div className="min-h-screen bg-[color:var(--color-primary)] py-8">
      <div className="max-padd-container">
        {/* Header (removed H1 tag per previous request) */}
        <div className="text-center mb-8">
        </div>

        {/* Chat Container */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Chat Header */}
          <div className="bg-solid text-white p-6 flexBetween">
            <div className="flexStart space-x-3">
              <div className="w-12 h-12 bg-solidTwo rounded-full flexCenter">
                <span className="text-2xl">🤖</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">FoodieBot</h3>
                <div className="flexStart space-x-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  <span className="text-sm">Online & Ready to Help</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm opacity-90">Response time: ~2 sec</p>
            </div>
          </div>

          {/* Messages Area - Increased height and set background to white */}
          <div className="h-[500px] overflow-y-auto p-6 space-y-4 bg-white">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl shadow-sm ${
                    message.sender === 'user'
                      ? 'bg-solid text-white rounded-br-sm'
                      : 'bg-white text-gray-800 rounded-bl-sm border border-gray-200'
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                  <p className={`text-xs mt-2 ${
                    message.sender === 'user' ? 'text-white/70' : 'text-gray-500'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            
            {/* Conditional Carousel Display */}
            {isOnlyInitialMessage && !hasUserInteracted && <MenuCarousel />}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white text-gray-800 px-4 py-3 rounded-2xl rounded-bl-sm border border-gray-200 shadow-sm">
                  <div className="flexStart space-x-1">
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
            <div className="flexBetween space-x-4">
              <input
                type="text"
                placeholder="Type your message here... (e.g., 'I want a burger')"
                className="flex-grow px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-solid transition-colors text-sm"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={isTyping}
              />
              <button
                onClick={handleSend}
                disabled={inputText.trim() === '' || isTyping}
                className="bg-solid hover:bg-solidOne disabled:bg-gray-400 text-white px-6 py-3 rounded-xl font-medium transition-colors shadow-lg disabled:cursor-not-allowed flexCenter"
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
          <div className="flexCenter flex-wrap gap-3">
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