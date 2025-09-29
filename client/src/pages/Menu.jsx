// client/src/pages/Menu.jsx (FINAL WORKING VERSION)

import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios'; 
import { assets } from '../assets/data'; 
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../components/CartContext'; 

// --- CONFIGURATION ---
const PRODUCTS_PER_PAGE = 8;
const PREP_TIME = "5m"; 
const COOK_TIME = "20m"; 

// Helper function to extract all unique types/categories (OK)
const getUniqueItems = (products, key) => {
    if (!Array.isArray(products) || products.length === 0) { 
        return [];
    }
    // Added safety filter here
    return Array.from(new Set(products.map(p => p[key]).filter(item => item !== undefined)));
};

// ❌ REMOVED: const getImageUrl = (imagePath) => { ... } 
// The logic is moved directly into ProductCard


const Menu = () => {
    const { addToCart } = useCart(); 
    const navigate = useNavigate();

    // STATES FOR API DATA MANAGEMENT
    const [productsData, setProductsData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [filters, setFilters] = useState({
        categories: [],
        types: [],
    });
    const [sortBy, setSortBy] = useState('relevant');
    const [currentPage, setCurrentPage] = useState(1);
    
    // FETCH DATA IN useEffect
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                // FIX: Use full backend URL since your frontend is on port 5173
                const response = await axios.get('http://localhost:3000/api/products'); 
                setProductsData(response.data); 
                setFilters({ categories: [], types: [] });
                setLoading(false);

            } catch (err) {
                console.error("Failed to fetch products:", err);
                setError("Failed to load the menu. Please check the server connection and seed data.");
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // Derived states now depend on productsData
    const uniqueCategories = useMemo(() => getUniqueItems(productsData, 'category'), [productsData]);
    const uniqueTypes = useMemo(() => getUniqueItems(productsData, 'type'), [productsData]);

    // Filter and Sort Logic (OK)
    const filteredAndSortedProducts = useMemo(() => {
        if (!Array.isArray(productsData)) return []; 
        
        let result = [...productsData]; 

        // FILTERING
        if (filters.categories.length > 0) {
            result = result.filter(p => filters.categories.includes(p.category));
        }
        if (filters.types.length > 0) {
            result = result.filter(p => filters.types.includes(p.type));
        }

        // SORTING
        return result.sort((a, b) => {
            const getPrice = (p) => Math.min(...Object.values(p.price || {}));
            
            const priceA = getPrice(a);
            const priceB = getPrice(b);
            const titleA = a.title?.toLowerCase() || '';
            const titleB = b.title?.toLowerCase() || '';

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
                    const dateA = a.date || (a.createdAt ? new Date(a.createdAt).getTime() : 0);
                    const dateB = b.date || (b.createdAt ? new Date(b.createdAt).getTime() : 0);
                    return dateB - dateA;
            }
        });
    }, [filters, sortBy, productsData]); 

    // Pagination Logic (OK)
    const totalPages = Math.ceil(filteredAndSortedProducts.length / PRODUCTS_PER_PAGE);
    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
    const currentProducts = filteredAndSortedProducts.slice(startIndex, startIndex + PRODUCTS_PER_PAGE);
    
    useEffect(() => {
        setCurrentPage(1);
    }, [filters, sortBy]);

    // Handlers (OK)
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
        
        const pricePerItem = product.price[size];
        addToCart(product, size, pricePerItem); 
        
        console.log(`Added ${product.title} (${size}) to cart!`);
    };

    // Product Card Component (CRITICALLY FIXED)
    const ProductCard = ({ product }) => {
        const availableSizes = Array.isArray(product.sizes) ? product.sizes : [product.sizes];
        const initialSizeKey = availableSizes[0];

        const [selectedSizeKey, setSelectedSizeKey] = useState(initialSizeKey);
        const [imageError, setImageError] = useState(false);

        const priceObj = product.price || {};
        const priceValue = priceObj[selectedSizeKey] || 0;
        const currentPrice = priceValue.toFixed(2);
        
        const handleSizeSelect = (sizeKey, e) => {
            e.stopPropagation();
            e.preventDefault();
            setSelectedSizeKey(sizeKey);
        };

        const handleImageError = () => {
            setImageError(true);
        };
        
        const renderRating = () => {
            const starIcon = <img src={assets.star} alt="Star" className="w-4 h-4" />;
            return (
                <div className="flex items-center space-x-0.5 text-yellow-500">
                    {Array(5).fill(0).map((_, i) => (
                        <span key={i}>{starIcon}</span>
                    ))}
                    <span className="text-sm font-bold ml-1 text-gray-800">5.0</span>
                </div>
            );
        };

        // FINAL WORKING PATH LOGIC
        const imageBaseUrl = 'http://localhost:3000'; 
        const imagePathFromDB = product.images?.[0];

        const imageSrc = imageError || !imagePathFromDB 
            ? assets.logoImg 
            : `${imageBaseUrl}${imagePathFromDB}`; 
        
        // Finalized Description Logic
        const shortDescription = (product.description || '')
            .substring(0, 50)
            .trim();
        const displayDescription = shortDescription 
            ? `${shortDescription}...` 
            : 'Delicious food made fresh daily!';


        return (
            <div className="bg-white rounded-xl shadow-lg transition-transform hover:scale-[1.03] duration-300 overflow-hidden group cursor-pointer">
                {/* Image */}
                <div className="relative w-full h-40 overflow-hidden bg-gray-200">
                    <img 
                        src={imageSrc}
                        alt={product.title} 
                        className="w-full h-full object-cover transition-transform duration-500"
                        onError={handleImageError} 
                    />
                    {imageError && ( 
                        <div className="absolute inset-0 flex items-center justify-center bg-gray-200 text-gray-500 text-sm">
                            Image not found
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-800 line-clamp-2">{product.title}</h3>
                    <div className="flex items-center justify-start gap-x-2">
                        <p className="text-sm text-gray-500">{product.category}</p>
                        {renderRating()} 
                    </div>
                    <p className="text-sm text-gray-600 my-2 line-clamp-2">
                         {displayDescription}
                    </p>

                    {/* Dynamic Size Select & Price */}
                    <div className="flex items-center justify-between mb-4 mt-2">
                        <div className="flex space-x-2">
                            {Object.keys(priceObj).map(sizeKey => (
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

    // SidebarFilter Component (OK)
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
    
    // Render
    if (loading) {
        return <div className="max-padd-container pt-40 text-center text-xl font-bold">Loading Menu...</div>;
    }

    if (error) {
        return <div className="max-padd-container pt-40 text-center text-xl font-bold text-red-600">{error}</div>;
    }
    
    if (productsData.length === 0) {
         return <div className="max-padd-container pt-40 text-center text-xl font-bold">No products found. Please run the seed script.</div>;
    }

    return (
        <div className="bg-[color:var(--color-primary)] min-h-screen pt-32 pb-10 lg:pt-40"> 
            <div className="max-padd-container grid grid-cols-1 lg:grid-cols-4 gap-10">
                
                {/* Left Sidebar for Filters */}
                <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-lg h-full">
                    
                    {/* Search Bar */}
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