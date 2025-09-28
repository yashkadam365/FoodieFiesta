import React, { useState } from 'react';
import { assets } from '../assets/data'; // Import your local assets
import { useNavigate } from 'react-router-dom'; // Keep this for future use if needed

// Component for the submission pop-up
const SubmissionToast = ({ onClose }) => {
    return (
        <div 
            className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-lg shadow-2xl z-[100] transform transition-all duration-300 animate-slide-in"
        >
            <div className="flex items-center justify-between">
                <p className="font-semibold flex items-center">
                    {/* Using a placeholder success icon, or you can use assets.right */}
                    <img src={assets.right} alt="Success" className="w-5 h-5 mr-2 invert" />
                    Form submitted successfully!
                </p>
                <button onClick={onClose} className="ml-4 p-1 hover:bg-green-600 rounded-full">
                    {/* Placeholder for a close icon, or use assets.menuClose */}
                    <img src={assets.menuClose} alt="Close" className="w-4 h-4 invert" />
                </button>
            </div>
        </div>
    );
};

// Define primary color for consistency
const PRIMARY_RED = '#d5674c'; 
const INPUT_BG = 'rgba(238, 203, 192, 0.4)';

const Contact = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        emailAddress: '',
        message: '',
    });
    const [showToast, setShowToast] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("Form data submitted:", formData);

        // Reset the form fields
        setFormData({
            fullName: '',
            emailAddress: '',
            message: '',
        });

        // Show the success pop-up
        setShowToast(true);

        // Hide the pop-up after 5 seconds
        setTimeout(() => {
            setShowToast(false);
        }, 5000);
    };

    return (
        <section className='pt-20 pb-16 min-h-screen' style={{ backgroundColor: '#fdf7f5' }}> 
            <div className='max-w-xl mx-auto py-12 px-4 sm:px-6 lg:px-8'>
                
                {/* Header Content */}
                <div className="text-center mb-10">
                    <span className="bg-gray-800 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                        Contact Us
                    </span>
                    <h1 className="text-5xl font-extrabold text-gray-800 mt-4 mb-2">
                        Let's <span style={{ color: PRIMARY_RED }}>Get In Touch</span>.
                    </h1>
                    <p className="text-gray-600">
                        Or just reach out manually to us at 
                        <a href="mailto:hello@foodiefiesta.com" className="font-semibold hover:underline ml-1" style={{ color: PRIMARY_RED }}>
                            hello@foodiefiesta.com
                        </a>
                    </p>
                </div>
                
                {/* Contact Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    
                    {/* Full Name Field */}
                    <div>
                        <label htmlFor="fullName" className="block text-lg font-medium text-gray-800 mb-2">
                            Full Name
                        </label>
                        <div className="relative">
                            <input
                                type="text"
                                id="fullName"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                required
                                className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-700 placeholder-gray-500 ring-0 focus:ring-0 focus:outline-none"
                                style={{ backgroundColor: INPUT_BG }} 
                            />
                            {/* Icon using assets.user */}
                            <img src={assets.user} alt="User" className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
                        </div>
                    </div>

                    {/* Email Address Field */}
                    <div>
                        <label htmlFor="emailAddress" className="block text-lg font-medium text-gray-800 mb-2">
                            Email Address
                        </label>
                        <div className="relative">
                            <input
                                type="email"
                                id="emailAddress"
                                name="emailAddress"
                                value={formData.emailAddress}
                                onChange={handleChange}
                                placeholder="Enter your email address"
                                required
                                className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-700 placeholder-gray-500 ring-0 focus:ring-0 focus:outline-none"
                                style={{ backgroundColor: INPUT_BG }}
                            />
                            {/* Icon using assets.mail */}
                            <img src={assets.mail} alt="Mail" className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
                        </div>
                    </div>

                    {/* Message Field */}
                    <div>
                        <label htmlFor="message" className="block text-lg font-medium text-gray-800 mb-2">
                            Message
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Enter your message"
                            rows="6"
                            required
                            className="w-full p-4 rounded-xl text-gray-700 placeholder-gray-500 ring-0 focus:ring-0 focus:outline-none resize-none"
                            style={{ backgroundColor: INPUT_BG }}
                        ></textarea>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full mt-4 flex justify-center items-center py-3 px-6 rounded-xl text-lg font-semibold text-white transition-colors duration-300 shadow-lg"
                        style={{ backgroundColor: PRIMARY_RED, hover: { backgroundColor: '#c15840' } }}
                    >
                        Submit Form 
                        {/* Icon using assets.forward or assets.right */}
                        <img src={assets.forward} alt="Forward" className="w-5 h-5 ml-2 invert" /> 
                    </button>
                </form>
            </div>
            
            {/* Submission Pop-up (Toast) */}
            {showToast && <SubmissionToast onClose={() => setShowToast(false)} />}
        </section>
    );
};

export default Contact;