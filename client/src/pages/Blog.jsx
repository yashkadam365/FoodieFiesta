import React from 'react';
import { blogs } from '../assets/data'; // Import the blogs array from data.js
import { useNavigate } from 'react-router-dom'; // Use navigate if you plan to link to a single blog post

// BlogCard Component for reusable styling
const BlogCard = ({ blog }) => {
    // Note: You can uncomment the useNavigate and onClick below
    // if you implement a /blog/:id page.
    // const navigate = useNavigate();
    
    return (
        <div 
            className="flex flex-col border border-gray-100 bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
            // onClick={() => navigate('/blog/some-blog-slug')}
            // role="button"
        >
            {/* Image Section */}
            <div className="relative h-48 sm:h-56 w-full">
                <img 
                    src={blog.image} 
                    alt={blog.title} 
                    className="w-full h-full object-cover"
                />
                {/* Category Badge (Left Side) */}
                <div className="absolute top-4 left-0 bg-red-600 text-white text-xs font-bold px-3 py-1 uppercase rounded-r-lg shadow-md">
                    {blog.category}
                </div>
                {/* Date Stamp (Right Side) */}
                <div className="absolute top-4 right-4 bg-white text-gray-800 text-xs font-semibold px-2 py-1 rounded-full shadow-md">
                    28/09/2025
                </div>
            </div>

            {/* Content Section */}
            <div className="p-4 flex flex-col flex-grow">
                {/* Title */}
                <h3 className="text-lg font-bold text-gray-800 mb-2 leading-tight">
                    {blog.title}
                </h3>
                {/* Description */}
                <p className="text-sm text-gray-600 mb-4 flex-grow">
                    {blog.description}
                </p>
                {/* Read Blog Button */}
                <button 
                    className="self-start text-sm font-semibold text-white bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition-colors"
                >
                    Read Blog
                </button>
            </div>
        </div>
    );
};


const Blog = () => {
  return (
    // Added pt-20 to clear the fixed header and max-padd-container for alignment
    <section className='pt-20 pb-16'>
        <div className='max-padd-container'>
            <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">Our Latest Posts</h1>
            
            {/* Blog Grid Layout */}
            {/* The grid is set up for 3 columns on medium/large screens */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogs.map((blog, index) => (
                    // Using the index as a fallback key (assuming titles might not be unique)
                    <BlogCard key={index} blog={blog} />
                ))}
            </div>
        </div>
    </section>
  );
};

export default Blog;