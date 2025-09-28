import React from 'react';
import { assets } from '../assets/data'; 
import { Link } from 'react-router-dom';

const Footer = () => {
    // Assuming '--color-solid' and '--color-solidOne' are your primary/accent colors
    // and that var(--color-primary) is the light background color (like the beige/pink in the screenshot)

    const companyLinks = [
        { name: 'About', path: '/about' },
        { name: 'Careers', path: '/careers' },
        { name: 'Press', path: '/press' },
        { name: 'Blog', path: '/blog' },
        { name: 'Partners', path: '/partners' },
    ];

    const supportLinks = [
        { name: 'Help Center', path: '/help' },
        { name: 'Safety Information', path: '/safety' },
        { name: 'Cancellation Options', path: '/cancel' },
        { name: 'Contact Us', path: '/contact' },
        { name: 'Accessibility', path: '/accessibility' },
    ];

    return (
        <footer className="bg-[color:var(--color-primary)] pt-16 mt-20 text-gray-700"> 
            <div className="max-padd-container flex flex-col">

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16">
                    
                    {/* Column 1: Logo and Social Media */}
                    <div className="lg:col-span-2 space-y-4">
                        {/* FIX: Restored the correct, final, compact, and stacked logo structure */}
                        <Link to={'/'} className='flex items-start gap-x-2'> 
                            <img src={assets.logoImg} alt='logoImg' className='h-16'/> 
                            <div>
                              <span className='hidden sm:block font-extrabold text-3xl relative top-1 left-1'>Foodie</span>
                              <span className='hidden sm:block font-extrabold text-xs relative left-1.5 tracking-[10px] uppercase text-solid'>Fiesta</span>
                            </div>
                        </Link>
                        
                        <p className="text-sm text-gray-600 max-w-xs"> 
                            Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text
                        </p>

                        {/* Social Icons */}
                        <div className="flex space-x-4 pt-2">
                            <img src={assets.facebook} alt="Facebook" className="w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity" />
                            <img src={assets.instagram} alt="Instagram" className="w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity" />
                            <img src={assets.twitter} alt="Twitter" className="w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity" />
                            <img src={assets.linkedin} alt="LinkedIn" className="w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity" />
                        </div>
                    </div>

                    {/* Column 2: Company Links */}
                    <div className="space-y-3">
                        <h4 className="text-lg font-bold text-gray-800 mb-4">COMPANY</h4>
                        {companyLinks.map((link) => (
                            <Link 
                                key={link.name} 
                                to={link.path} 
                                className="block text-sm text-gray-600 hover:text-[color:var(--color-solid)] transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Column 3: Support Links */}
                    <div className="space-y-3">
                        <h4 className="text-lg font-bold text-gray-800 mb-4">SUPPORT</h4>
                        {supportLinks.map((link) => (
                            <Link 
                                key={link.name} 
                                to={link.path} 
                                className="block text-sm text-gray-600 hover:text-[color:var(--color-solid)] transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Column 4: Stay Updated/Newsletter */}
                    <div className="lg:col-span-1">
                        <h4 className="text-lg font-bold text-gray-800 mb-4">STAY UPDATED</h4>
                        <p className="text-sm text-gray-600 mb-4">
                            Subscribe to our newsletter for inspiration and special offers:
                        </p>
                        <div className="flex items-center">
                            <input
                                type="email"
                                placeholder="Your email"
                                className="p-3 w-full rounded-l-md border border-gray-300 focus:ring-[color:var(--color-solid)] focus:border-[color:var(--color-solid)] transition-all bg-white text-gray-700 placeholder-gray-400 text-sm"
                                style={{
                                    backgroundImage: 'linear-gradient(to right, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.5))',
                                    backgroundColor: 'transparent'
                                }}
                            />
                            <button className="bg-[color:var(--color-solid)] hover:bg-[color:var(--color-solidOne)] text-white font-semibold py-3 px-6 rounded-r-md transition-colors text-sm whitespace-nowrap">
                                Subscribe
                            </button>
                        </div>
                    </div>

                </div>

                {/* Bottom Bar: Copyright and Legal Links */}
                <div className="border-t border-gray-200 pt-6 pb-8 flex justify-between flex-col sm:flex-row items-center text-sm text-gray-600">
                    <p className="mb-4 sm:mb-0">
                        © 2025 FoodieFiesta. All rights reserved.
                    </p>
                    <div className="flex space-x-4">
                        <Link to="/privacy" className="hover:text-[color:var(--color-solid)] transition-colors">Privacy</Link>
                        <Link to="/terms" className="hover:text-[color:var(--color-solid)] transition-colors">Terms</Link>
                        <Link to="/sitemap" className="hover:text-[color:var(--color-solid)] transition-colors">Sitemap</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;