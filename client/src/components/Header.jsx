import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserButton, SignedIn, SignedOut, SignInButton } from "@clerk/clerk-react";
import { useCart } from './CartContext';
import { assets } from '../assets/data';

// Custom Orders Icon Component
const OrdersIcon = () => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="16" 
        height="16" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
    >
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
        <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
    </svg>
);

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { cartCount } = useCart();
    const navigate = useNavigate();

    // Function to close the mobile menu
    const closeMenu = () => setIsMenuOpen(false);

    return (
        // Restored: absolute positioning, light background, removed shadow
        <header className='absolute top-0 left-0 right-0 z-50 py-3' style={{ backgroundColor: '#fdf7f5' }}> 
            {/* CONTAINER */}
            <div className='max-padd-container flexBetween'>
                
                {/* LOGO (Using Link for proper routing) */}
                <div className='flex flex-1'>
                    <Link to={'/'} className='flex items-end'>
                        <img src={assets.logoImg} alt='logoImg' className='h-12'/>
                        <div>
                            <span className='hidden sm:block font-extrabold text-3xl relative top-1 left-1'>Foodie</span>
                            <span className='hidden sm:block font-extrabold text-xs relative left-1.5 tracking-[10px] uppercase text-solid'>Fiesta</span>
                        </div>
                    </Link>
                </div>

                {/* NAVBAR (Using Link for proper routing) */}
                {/* IMPORTANT FIX: Changed 'medium-15 p-1' to 'px-3 py-1' for better clickable area */}
                <nav className='flexCenter flex-1 hidden lg:flex gap-x-5 cl:gap-x-1'> 
                    {/* Ensure sufficient padding for a large clickable area */}
                    <Link 
                        to="/"
                        className="text-gray-700 hover:text-orange-500 font-medium transition-colors uppercase px-3 py-1"
                    >
                        Home
                    </Link>
                    <Link 
                        to="/menu"
                        className="text-gray-700 hover:text-orange-500 font-medium transition-colors uppercase px-3 py-1"
                    >
                        Menu
                    </Link>
                    <Link 
                        to="/blog"
                        className="text-gray-700 hover:text-orange-500 font-medium transition-colors uppercase px-3 py-1"
                    >
                        Blog
                    </Link>
                    <Link 
                        to="/contact"
                        className="text-gray-700 hover:text-orange-500 font-medium transition-colors uppercase px-3 py-1"
                    >
                        Contact
                    </Link>
                </nav>
                
                {/* BUTTONS & PROFILE */}
                <div className='flex flex-1 items-center sm:justify-end gap-x-4 sm:gap-x-8'>
                    
                    {/* Mobile Menu Button */}
                    <button 
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="lg:hidden p-2"
                    >
                        <div className="w-6 h-6 flex flex-col justify-around">
                            <span className="block w-full h-0.5 bg-gray-600"></span>
                            <span className="block w-full h-0.5 bg-gray-600"></span>
                            <span className="block w-full h-0.5 bg-gray-600"></span>
                        </div>
                    </button>
                    
                    {/* Cart Icon (Using Link for proper routing) */}
                    <Link to="/cart" className='relative cursor-pointer'>
                        <img src={assets.cartAdded} alt='Cart Icon' className='min-w-11 bg-white rounded-full p-2'/>
                        
                        {/* Cart Count Badge */}
                        {cartCount > 0 && (
                            <label className='absolute top-0 right-[-10px] text-xs font-bold bg-red-500 text-white flexCenter rounded-full h-6 px-2 min-w-[24px]'>
                                {cartCount}
                            </label>
                        )}
                    </Link>
                    
                    {/* User Authentication */}
                    <SignedIn>
                        <UserButton 
                            afterSignOutUrl="/" 
                            appearance={{ elements: { avatarBox: "w-10 h-10" }}}
                        >
                            <UserButton.MenuItems>
                                <UserButton.Action 
                                    label="My Orders"
                                    labelIcon={<OrdersIcon />}
                                    onClick={() => navigate('/my-orders')}
                                />
                            </UserButton.MenuItems>
                        </UserButton>
                    </SignedIn>

                    <SignedOut>
                        <SignInButton mode="modal">
                            <button className='bg-transparent text-gray-700 hover:text-orange-500 font-medium transition-colors px-4 py-2'>
                                Sign In
                            </button>
                        </SignInButton>
                    </SignedOut>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="lg:hidden bg-white border-t border-gray-200 absolute top-full right-0 w-52 shadow-xl ring-1 ring-slate-900/5">
                    <nav className="flex flex-col space-y-2 p-4">
                        <Link 
                            to="/"
                            onClick={closeMenu}
                            className="text-left py-2 text-gray-700 hover:text-orange-500 font-medium"
                        >
                            Home
                        </Link>
                        <Link 
                            to="/menu"
                            onClick={closeMenu}
                            className="text-left py-2 text-gray-700 hover:text-orange-500 font-medium"
                        >
                            Menu
                        </Link>
                        <Link 
                            to="/blog"
                            onClick={closeMenu}
                            className="text-left py-2 text-gray-700 hover:text-orange-500 font-medium"
                        >
                            Blog
                        </Link>
                        <Link 
                            to="/contact"
                            onClick={closeMenu}
                            className="text-left py-2 text-gray-700 hover:text-orange-500 font-medium"
                        >
                            Contact
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;