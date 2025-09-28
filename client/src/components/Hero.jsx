import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// FIX: Explicitly adding .js extension to help with module resolution
import { assets } from '../assets/data.js'; 

const Hero = () => {
  // 1. State for the input field (for demonstration purposes)
  const [inputText, setInputText] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate();
  
  // Function to handle input focus - expands chat and navigates
  const handleInputFocus = () => {
    // First expand the chat
    setIsExpanded(true);
    
    // After a short delay for the expansion animation, navigate to chatbot
    setTimeout(() => {
      navigate('/chatbot');
    }, 800); // 800ms delay to show the expansion effect
  };

  // NEW FUNCTION: Handle navigation to the Menu page
  const handleViewMenu = () => {
    navigate('/menu');
  };

  // Function to handle sending the message (will contain AI logic later)
  const handleSend = () => {
    if (inputText.trim() !== '') {
      console.log('Sending message:', inputText);
      // In a real app, you would send this to the Gemini API here.
      
      // Clear the input field after sending
      setInputText('');
    }
  };

  // Allow sending by pressing Enter key
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <section className="py-12 sm:py-20 lg:py-28">
      {/* max-padd-container applies mx-auto, max-w, and responsive padding */}
      <div className="max-padd-container flex flex-col lg:flex-row items-center justify-between">
        
        {/* Left Text Content Area */}
        <div className="lg:w-1/2 w-full mb-10 lg:mb-0 pr-0 lg:pr-12"> 
          
          {/* Sub-headline (using the h3 utility definition from index.css) */}
          <h3 className="text-xl sm:text-2xl font-medium text-gray-700 mb-2">
            Forget Endless Scrolling. Order Your Meal in Seconds.
          </h3>
          
          {/* Main Headline (using the h1 utility definition from index.css) */}
          <h1 className="h1 leading-tight text-textColor">
            <span className="text-solidOne">Chat, Tap, Eat.</span> 
            <span className="text-solidTwo"> The Fastest Way</span> to Food Delivery.
          </h1>
          
          {/* Updated Offer/Pricing */}
          <p className="p text-2xl font-bold mt-4 mb-8 text-gray-700">
            Get <span className="text-solid">10% Off</span> Your First Chat Order!
          </p>
          
          {/* CTA Button: Updated onClick handler */}
          <div className="button mb-8">
            <button 
              onClick={handleViewMenu} // ATTACHED THE NAVIGATION FUNCTION HERE
              className="bg-solid hover:bg-red-600 text-white font-semibold py-3 px-8 rounded-lg shadow-xl hover:shadow-2xl active:shadow-lg transition duration-300"
            >
              View Our Menu
            </button>
          </div>
          
          {/* Trust badges and stars - UPDATED SECTION */}
          <div className="trust-badges flex items-center space-x-2 mt-8">
            {/* Real Profile Pictures with hover effect */}
            <div className="flex -space-x-3">
                {/* Avatar 1 */}
                <img 
                    src={assets.user1} 
                    alt="User 1 review" 
                    className="h-10 w-10 rounded-full border-2 border-white shadow-md transition duration-200 hover:scale-105 object-cover" 
                />
                {/* Avatar 2 */}
                <img 
                    src={assets.user2} 
                    alt="User 2 review" 
                    className="h-10 w-10 rounded-full border-2 border-white shadow-md transition duration-200 hover:scale-105 object-cover" 
                />
                {/* Avatar 3 */}
                <img 
                    src={assets.user3} 
                    alt="User 3 review" 
                    className="h-10 w-10 rounded-full border-2 border-white shadow-md transition duration-200 hover:scale-105 object-cover" 
                />
                {/* Count Placeholder (for +100,000) */}
                <span className="h-10 w-10 rounded-full border-2 border-white shadow-md transition duration-200 hover:scale-105 object-cover flex justify-center items-center text-xs font-bold bg-solid text-white">
                    +97
                </span>
            </div>
            {/* Star Rating and Trust Text */}
            <div className="flex items-center ml-2">
                <span className="text-yellow-500 text-xl">⭐⭐⭐⭐⭐</span>
                <span className="ml-2 text-sm font-semibold text-gray-800">5.0</span>
            </div>
            <p className="p text-sm text-gray-600 ml-4">
                Trusted by <span className="font-bold">100,000+</span> users
            </p>
          </div>
        </div>

        {/* Right / Image Content Area (Clean, Interactive Chat Widget) */}
        {/* FIX 1: Changed background from bg-gray-100 to bg-primary/50 to blend with theme */}
        <div className="lg:w-1/2 w-full flex justify-center items-center relative min-h-64 rounded-xl bg-[color:var(--color-primary)]/50 p-6">
            {/* Clean, intuitive Chat Widget as a card, now highly interactive with expansion */}
            <div 
              className={`relative w-full max-w-sm bg-white rounded-2xl shadow-2xl p-4 flex flex-col justify-end border border-gray-100 
                         transition-all duration-700 ease-in-out hover:shadow-3xl hover:-translate-y-1 cursor-pointer
                         ${isExpanded ? 'h-[600px] scale-110 z-50' : 'h-[480px]'}`}
            >
                {/* Simplified Chat header */}
                <div className="absolute top-0 left-0 w-full bg-solid text-white p-3 rounded-t-2xl flex items-center justify-between shadow-md">
                    <span className="font-bold text-lg ml-2">
                        {isExpanded ? 'Opening Full Chat...' : 'FoodieBot is here to help!'}
                    </span>
                    <span className="text-sm font-light mr-2 flex items-center">
                        Online 
                        <span className={`inline-block h-2 w-2 rounded-full bg-green-400 ml-1 ${isExpanded ? 'animate-bounce' : 'animate-pulse'}`}></span>
                    </span>
                </div>
                
                {/* Chat content area */}
                <div className={`h-full pt-16 overflow-y-auto space-y-3 pb-4 transition-all duration-500 ${isExpanded ? 'opacity-90' : 'opacity-100'}`}>
                    {/* Bot Message 1 - Focus on ordering prompt */}
                    <div className="flex justify-start">
                        <div className="bg-gray-100 p-3 rounded-r-xl rounded-bl-xl max-w-[85%] text-gray-800 text-sm shadow-sm">
                            Hi! What can I get started for you? Type a dish, or ask for the menu!
                        </div>
                    </div>
                    {/* User Message 1 (Example of a quick order) */}
                    <div className="flex justify-end">
                        <div className="bg-solidTwo text-white p-3 rounded-l-xl rounded-br-xl max-w-[85%] text-sm shadow-sm">
                            I want a Classic Cheese Burger.
                        </div>
                    </div>
                    {/* Bot Message 2 (Confirmation) */}
                    <div className="flex justify-start">
                        <div className="bg-gray-100 p-3 rounded-r-xl rounded-bl-xl max-w-[85%] text-gray-800 text-sm shadow-sm">
                            Great choice! One Classic Cheese Burger (🍔) added.
                        </div>
                    </div>
                    
                    {/* Expansion loading message */}
                    {isExpanded && (
                        <div className="flex justify-start animate-fadeIn">
                            <div className="bg-solid text-white p-3 rounded-r-xl rounded-bl-xl max-w-[85%] text-sm shadow-sm">
                                Let me open the full chat for you...
                            </div>
                        </div>
                    )}
                </div>
                
                {/* Input area - Primary CTA */}
                <div className="absolute bottom-0 left-0 w-full p-4 bg-white rounded-b-2xl border-t border-gray-200">
                    <div className="flex items-center space-x-2">
                        <input 
                            type="text" 
                            placeholder={isExpanded ? "Opening full chat..." : "Type your order here..."}
                            className={`flex-grow p-3 border-2 rounded-lg text-sm focus:outline-none bg-gray-50 shadow-inner 
                                    transition-all duration-300
                                    ${isExpanded 
                                        ? 'border-solid bg-solid/10 placeholder-solid cursor-wait' 
                                        : 'border-solidOne placeholder-gray-500 hover:bg-white hover:shadow-md cursor-text'
                                    }`}
                            // State binding
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            onKeyDown={handleKeyPress}
                            onFocus={handleInputFocus}
                            disabled={isExpanded}
                        />
                        <button 
                            className={`text-white p-3 rounded-lg shadow-md transition-all duration-300
                                ${isExpanded 
                                    ? 'bg-solid animate-pulse cursor-wait' 
                                    : 'bg-solid hover:bg-solidOne disabled:bg-gray-400'
                                }`}
                            onClick={isExpanded ? null : handleSend}
                            disabled={inputText.trim() === '' || isExpanded}
                        >
                            {/* Send Icon or Loading Icon */}
                            {isExpanded ? (
                                <svg className="animate-spin" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 12a9 9 0 11-6.219-8.56"/>
                                </svg>
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-send">
                                    <line x1="22" y1="2" x2="11" y2="13"></line>
                                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                                </svg>
                            )}
                        </button>
                    </div>
                    <p className={`text-xs text-center mt-2 transition-all duration-300 ${isExpanded ? 'text-solid' : 'text-gray-400'}`}>
                        {isExpanded ? 'Redirecting to full chat experience...' : 'Start typing your order above!'}
                    </p>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;