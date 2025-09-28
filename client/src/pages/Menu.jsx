import React, { useState, useEffect, useMemo } from 'react';
import { assets, dummyProducts } from '../assets/data'; 
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../components/CartContext'; // Path to CartContext is correct

// --- CONFIGURATION ---
const PRODUCTS_PER_PAGE = 8;
const PREP_TIME = "5m"; // Dummy prep time
const COOK_TIME = "20m"; // Dummy cook time

// Helper function to extract all unique types/categories
const getUniqueItems = (products, key) => {
    return Array.from(new Set(products.map(p => p[key])));
};


const Menu = () => {
    // FIX: Context now provides the function to add items with full details
    const { addToCart } = useCart(); 
    const navigate = useNavigate();

    const [filters, setFilters] = useState({
        categories: [],
        types: [],
    });
    const [sortBy, setSortBy] = useState('relevant');
    const [currentPage, setCurrentPage] = useState(1);
    
    // Derived states from dummyProducts
    const uniqueCategories = useMemo(() => getUniqueItems(dummyProducts, 'category'), []);
    const uniqueTypes = useMemo(() => getUniqueItems(dummyProducts, 'type'), []);

    // --- Filter and Sort Logic (Unchanged) ---
    const filteredAndSortedProducts = useMemo(() => {
        let result = dummyProducts;

        // 1. FILTERING
        if (filters.categories.length > 0) {
            result = result.filter(p => filters.categories.includes(p.category));
        }
        if (filters.types.length > 0) {
            result = result.filter(p => filters.types.includes(p.type));
        }

        // 2. SORTING
        return result.sort((a, b) => {
            const getPrice = (p) => Math.min(...Object.values(p.price));
            const priceA = getPrice(a);
            const priceB = getPrice(b);
            const titleA = a.title.toLowerCase();
            const titleB = b.title.toLowerCase();

            switch (sortBy) {
                case 'price_asc':
                    return priceA - priceB;
                case 'price_desc':
                    return priceB - priceA;
                case 'title_asc':
                    return titleA.localeCompare(titleB);
                case 'title_desc':
                    return titleB.localeCompare(a.title);
                case 'relevant':
                default:
                    return b.date - a.date;
            }
        });
    }, [filters, sortBy]);

    // --- Pagination Logic (Unchanged) ---
    const totalPages = Math.ceil(filteredAndSortedProducts.length / PRODUCTS_PER_PAGE);
    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
    const currentProducts = filteredAndSortedProducts.slice(startIndex, startIndex + PRODUCTS_PER_PAGE);
    
    useEffect(() => {
        setCurrentPage(1);
    }, [filters, sortBy]);


    // --- Handlers ---
    
    const handleCategoryChange = (category) => {
        setFilters(prev => ({
            ...prev,
            categories: prev.categories.includes(category)
                ? prev.categories.filter(c => c !== category)
                : [...prev.categories, category]
        }));
    };
    
    const handleTypeChange = (type) => {
        setFilters(prev => ({
            ...prev,
            types: prev.types.includes(type)
                ? prev.types.filter(t => t !== type)
                : [...prev.types, type]
        }));
    };

    const handleSortChange = (e) => {
        setSortBy(e.target.value);
    };

    const handleProductAddToCart = (product, size, e) => {
        if (e) {
            e.stopPropagation();
            e.preventDefault();
        }
        
        // FIX: Retrieve the correct price based on the currently selected size
        const pricePerItem = product.price[size];

        // FIX: Call the new context function with item details (Product object, size key, price)
        addToCart(product, size, pricePerItem); 
        
        console.log(`Added ${product.title} (${size}) to cart!`);
    };

    // --- Components ---
    
    const ProductCard = ({ product }) => {
        // Determine the initial selected size (e.g., the first size available)
        const initialSizeKey = product.sizes[0];
        const [selectedSizeKey, setSelectedSizeKey] = useState(initialSizeKey);

        // Calculate price based on selected size key
        const currentPrice = product.price[selectedSizeKey].toFixed(2);
        
        // Function to update the selected size, preventing page redirect
        const handleSizeSelect = (sizeKey, e) => {
            e.stopPropagation();
            e.preventDefault();
            setSelectedSizeKey(sizeKey);
        };
        
        // Render Star Rating
        const renderRating = () => {
            const starIcon = <img src={assets.star} alt="Star" className="w-4 h-4" />;
            return (
                <div className="flex items-center space-x-0.5 text-yellow-500">
                    {/* Render 5 yellow stars */}
                    {Array(5).fill(0).map((_, i) => starIcon)}
                    <span className="text-sm font-bold ml-1 text-gray-800">5.0</span>
                </div>
            );
        };

        return (
            // Card Container is a non-clickable div, but has hover effect
            <div 
                className="bg-white rounded-xl shadow-lg transition-transform hover:scale-[1.03] duration-300 overflow-hidden group cursor-pointer"
            >
                {/* Image */}
                <div className="relative w-full h-40 overflow-hidden">
                    <img 
                        src={product.images[0]} 
                        alt={product.title} 
                        className="w-full h-full object-cover transition-transform duration-500"
                    />
                </div>

                {/* Content */}
                <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-800 line-clamp-2">{product.title}</h3>
                    <div className="flex items-center justify-start gap-x-2">
                        <p className="text-sm text-gray-500">{product.category}</p>
                        {renderRating()} {/* Displaying rating below title */}
                    </div>
                    <p className="text-sm text-gray-600 my-2 line-clamp-2">
                         {product.description.substring(0, 50)}...
                    </p>

                    
                    {/* Dynamic Size Select & Price */}
                    <div className="flex items-center justify-between mb-4 mt-2">
                        <div className="flex space-x-2">
                            {Object.keys(product.price).map(sizeKey => (
                                <button
                                    key={sizeKey}
                                    onClick={(e) => handleSizeSelect(sizeKey, e)}
                                    className={`font-semibold px-2 py-1 rounded-sm text-xs transition-all duration-200 
                                                ${selectedSizeKey === sizeKey 
                                                    ? 'bg-solid text-white' 
                                                    : 'border border-gray-400 text-gray-700 hover:border-solid'
                                                }`}
                                >
                                    {sizeKey}
                                </button>
                            ))}
                        </div>
                        
                        {/* Price */}
                        <span className="text-xl font-extrabold text-solid">${currentPrice}</span>
                    </div>
                    
                    {/* Prep/Cook Time and Add to Cart Button */}
                    <div className="flexBetween text-xs text-gray-500 border-t pt-3">
                        <div className="flex space-x-4 font-medium">
                            <span>Prep {PREP_TIME}</span>
                            <span>Cook {COOK_TIME}</span>
                        </div>
                        <button 
                            onClick={(e) => handleProductAddToCart(product, selectedSizeKey, e)}
                            className="bg-solid text-white p-2 rounded-lg hover:bg-solidOne transition-colors shadow-md"
                        >
                            <img src={assets.cartAdd} alt="Add to cart" className="w-5 h-5 invert" />
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    // SidebarFilter Component (Unchanged)
    const SidebarFilter = ({ title, items, selected, onChange }) => (
        <div className="border-b border-gray-200 pb-6">
            <h4 className="font-bold text-gray-800 mb-4">{title}</h4>
            <div className="space-y-2 text-sm">
                {items.map(item => (
                    <div key={item} className="flex items-center">
                        <input
                            type="checkbox"
                            id={item}
                            checked={selected.includes(item)}
                            onChange={() => onChange(item)}
                            className="w-4 h-4 text-[color:var(--color-solid)] border-gray-300 rounded focus:ring-[color:var(--color-solid)] cursor-pointer"
                        />
                        <label htmlFor={item} className="ml-2 text-gray-700 capitalize cursor-pointer">
                            {item}
                        </label>
                    </div>
                ))}
            </div>
        </div>
    );
    
    // --- Render ---

    return (
        <div className="bg-[color:var(--color-primary)] min-h-screen pt-32 pb-10 lg:pt-40"> 
            
            <div className="max-padd-container grid grid-cols-1 lg:grid-cols-4 gap-10">
                
                {/* Left Sidebar for Filters */}
                <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-lg h-full">
                    
                    {/* Search Bar (Placeholder) */}
                    <div className="relative mb-6">
                        <input 
                            type="text" 
                            placeholder="Search here..." 
                            className="w-full p-3 pl-10 border border-gray-300 rounded-lg focus:ring-[color:var(--color-solid)] focus:border-[color:var(--color-solid)] text-sm"
                        />
                        <img src={assets.search} alt="Search Icon" className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                    </div>

                    {/* Sort By Dropdown */}
                    <div className="mb-6 border-b border-gray-200 pb-6">
                        <h4 className="font-bold text-gray-800 mb-2">Sort by Price</h4>
                        <div className="relative">
                            <select 
                                value={sortBy}
                                onChange={handleSortChange}
                                className="w-full p-3 border border-gray-300 rounded-lg bg-white text-sm appearance-none focus:ring-[color:var(--color-solid)] focus:border-[color:var(--color-solid)] cursor-pointer"
                            >
                                <option value="relevant">Relevant</option>
                                <option value="price_asc">Price: Low to High</option>
                                <option value="price_desc">Price: High to Low</option>
                                <option value="title_asc">Name: A to Z</option>
                                <option value="title_desc">Name: Z to A</option>
                            </select>
                        </div>
                    </div>
                    
                    {/* Category Filter */}
                    <div className="mb-6">
                        <SidebarFilter 
                            title="Categories" 
                            items={uniqueCategories} 
                            selected={filters.categories}
                            onChange={handleCategoryChange}
                        />
                    </div>
                    
                    {/* Type Filter */}
                    <div className="mb-6">
                        <SidebarFilter 
                            title="Types" 
                            items={uniqueTypes} 
                            selected={filters.types}
                            onChange={handleTypeChange}
                        />
                    </div>
                </div>

                {/* Right Content Area for Products */}
                <div className="lg:col-span-3">
                    
                    {/* Product Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-6">
                        {currentProducts.map(product => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="flexCenter mt-10 space-x-2">
                        <button 
                            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                            disabled={currentPage === 1}
                            className={`p-3 rounded-full text-white ${currentPage === 1 ? 'bg-gray-400 cursor-not-allowed' : 'bg-[color:var(--color-solid)] hover:bg-[color:var(--color-solidOne)]'}`}
                        >
                            <img src={assets.forward} alt="Previous" className="w-4 h-4 invert rotate-180" />
                        </button>

                        {/* Pagination Numbers */}
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                            <button
                                key={page}
                                onClick={() => setCurrentPage(page)}
                                className={`w-10 h-10 rounded-full font-bold transition-colors ${
                                    page === currentPage
                                        ? 'bg-[color:var(--color-solid)] text-white'
                                        : 'bg-white text-gray-700 hover:bg-gray-100'
                                }`}
                            >
                                {page}
                            </button>
                        ))}
                        
                        <button 
                            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                            disabled={currentPage === totalPages || totalPages === 0}
                            className={`p-3 rounded-full text-white ${currentPage === totalPages || totalPages === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-[color:var(--color-solid)] hover:bg-[color:var(--color-solidOne)]'}`}
                        >
                            <img src={assets.forward} alt="Next" className="w-4 h-4 invert" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Menu;
