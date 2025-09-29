import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { assets } from '../assets/data.js';
import { useNavigate } from 'react-router-dom';
import { SignedIn, SignedOut } from "@clerk/clerk-react"; 
import { Link } from 'react-router-dom';
import { useOrders } from '../components/OrderContext';

// Helper to format date string
const formatDate = (isoString) => {
    if (!isoString) return 'N/A';
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
};

// --- Order Card Component ---
const OrderCard = ({ order, productsData }) => {
    const navigate = useNavigate();
    
    // Helper function to find a product by its ID
    const getProductById = (productId) => {
        return productsData.find(p => p._id === productId);
    };
    
    // Get details of the first item to display on the main card body
    const firstItem = order.items?.[0] || {}; 
    const productDetails = getProductById(firstItem.productId);
    
    // Image path handling
    const imageBaseUrl = 'http://localhost:3000';
    const imagePathFromDB = productDetails?.images?.[0];
    const imageSrc = imagePathFromDB ? `${imageBaseUrl}${imagePathFromDB}` : assets.logoImg;
    const itemTitle = productDetails ? productDetails.title : 'Item Details Unavailable';
    
    // Determine status color for the badge
    const getStatusColor = (status) => {
        switch (status) {
            case 'Delivered': return 'text-green-600';
            case 'Out for delivery': return 'text-blue-600';
            case 'Pending': return 'text-orange-600';
            default: return 'text-gray-600';
        }
    };

    // Calculate display values from actual order data
    const itemPrice = firstItem.pricePerItem || 0;
    const itemQuantity = firstItem.quantity || 0;
    const itemSize = firstItem.sizeKey || 'N/A';
    const orderAmount = order.amount || 0;
    const orderID = order._id || 'N/A';
    
    const remainingItemCount = order.items?.length > 1 ? order.items.length - 1 : 0;
    const totalItemQuantity = order.items?.reduce((sum, item) => sum + (item.quantity || 0), 0) || 0;

    return (
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 mb-6 p-6">
            
            {/* Top Row: Main Item Preview */}
            <div className="flex items-start justify-between">
                <div className='flex items-center gap-4'>
                    <img 
                        src={imageSrc} 
                        alt={itemTitle} 
                        className="w-16 h-16 object-cover rounded-md shadow-md"
                        onError={(e) => { e.target.src = assets.logoImg; }}
                    />
                    <div>
                        <h3 className="text-lg font-bold text-gray-800">{itemTitle}</h3>
                        
                        {/* Item Details Line (Price, Qty, Size) */}
                        <p className="text-sm text-gray-600 space-x-1">
                            Price: <span className='font-semibold'>${itemPrice.toFixed(2)}</span> 
                            &nbsp; | &nbsp; Quantity: <span className='font-semibold'>{totalItemQuantity}</span> 
                            &nbsp; | &nbsp; Size: <span className='font-semibold'>{itemSize}</span>
                        </p>
                        
                        {/* If multiple items, show total count */}
                        {remainingItemCount > 0 && (
                            <p className="text-sm text-gray-500 mt-1">
                                + {remainingItemCount} more item{remainingItemCount > 1 ? 's' : ''}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* Bottom Row: Order Details and Tracking */}
            <div className="border-t border-gray-100 pt-4 mt-4 flex justify-between items-center flex-wrap">
                
                {/* Details Column */}
                <div className="text-sm text-gray-600 space-y-1">
                    <p>Order ID: <span className='font-medium text-gray-800'>{orderID}</span></p>
                    <p>Payment Status: <span className='font-medium text-gray-800'>{order.isPaid ? 'Paid' : 'Pending'}</span> | Method: <span className='font-medium text-gray-800'>{order.paymentMethod || 'N/A'}</span></p>
                    <p>Date: <span className='font-medium text-gray-800'>{formatDate(order.createdAt)}</span> | Amount: <span className='font-extrabold text-gray-800'>${orderAmount.toFixed(2)}</span></p>
                </div>

                {/* Status and Action Column */}
                <div className="text-right flex items-center space-x-4 mt-3 sm:mt-0">
                    <span className={`text-xs font-semibold`}>
                        Status: <span className={getStatusColor(order.status)}>{order.status}</span>
                    </span>
                    <button 
                        onClick={() => console.log('Tracking order:', orderID)}
                        className="bg-[color:var(--color-solid)] hover:bg-[color:var(--color-solidOne)] text-white font-semibold py-2 px-4 rounded-lg transition-colors shadow-md text-sm"
                    >
                        Track Order
                    </button>
                </div>
            </div>

            {/* Address Details */}
            {order.address && (
                <div className="border-t border-gray-100 pt-3 mt-3">
                    <div className="text-sm text-gray-600">
                        <p className="font-medium text-gray-700">Delivery Address:</p>
                        <p>{order.address.fullName} - {order.address.phoneNumber}</p>
                        <p>{order.address.flatNumber}, {order.address.area}, {order.address.city}, {order.address.state} - {order.address.zipCode}</p>
                        <span className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium mt-1">
                            {order.address.addressType}
                        </span>
                    </div>
                </div>
            )}
        </div>
    );
};

// --- CORE MY ORDERS PAGE ---
const MyOrders = () => {
    const navigate = useNavigate();
    const { orders } = useOrders();
    
    // State for products data
    const [productsData, setProductsData] = useState([]);
    const [loadingProducts, setLoadingProducts] = useState(true);
    
    // Fetch products data when component mounts
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get('http://localhost:3000/api/products');
                setProductsData(response.data);
                setLoadingProducts(false);
            } catch (err) {
                console.error("Failed to fetch products:", err);
                setLoadingProducts(false);
            }
        };

        fetchProducts();
    }, []);
    
    // Style adjustment for header overlap
    const headerOffsetStyle = "pt-32 pb-10 lg:pt-40"; 

    return (
        <div className={`bg-[color:var(--color-primary)] min-h-screen ${headerOffsetStyle}`}>
            <div className="max-padd-container">
                
                <h1 className="text-3xl font-extrabold text-gray-800 mb-2">MY ORDERS <span className="text-[color:var(--color-solid)]">LIST</span></h1>
                <div className="w-20 h-1 bg-[color:var(--color-solidOne)] mb-8"></div>

                {/* Content Protected by Clerk SignedIn Component */}
                <SignedIn>
                    {loadingProducts ? (
                        <div className="bg-white p-10 rounded-xl shadow-lg text-center">
                            <p className="text-gray-600">Loading orders...</p>
                        </div>
                    ) : (
                        <>
                            {/* Display real orders from OrderContext */}
                            {Array.isArray(orders) && orders.length > 0 ? (
                                <div className="space-y-6">
                                    {orders.map(order => (
                                        <OrderCard key={order._id} order={order} productsData={productsData} />
                                    ))}
                                </div>
                            ) : (
                                <div className="bg-white p-10 rounded-xl shadow-lg text-center">
                                    <h3 className="text-xl font-semibold text-gray-700 mb-4">No Orders Found</h3>
                                    <p className="text-gray-500 mb-6">Looks like you haven't placed any orders yet. Time to explore the menu!</p>
                                    <Link to="/menu" className="inline-block bg-[color:var(--color-solid)] text-white py-2 px-6 rounded-lg hover:bg-[color:var(--color-solidOne)] transition-colors">
                                        View Menu
                                    </Link>
                                </div>
                            )}
                        </>
                    )}
                </SignedIn>

                {/* Content for Signed Out Users */}
                <SignedOut>
                    <div className="bg-white p-10 rounded-xl shadow-lg text-center">
                        <h3 className="text-xl font-semibold text-gray-700 mb-4">Access Denied</h3>
                        <p className="text-gray-500 mb-6">Please log in to view your order history.</p>
                        <Link to="/" className="inline-block bg-[color:var(--color-solid)] text-white py-2 px-6 rounded-lg hover:bg-[color:var(--color-solidOne)] transition-colors">
                            Go to Home / Login
                        </Link>
                    </div>
                </SignedOut>

            </div>
        </div>
    );
}

export default MyOrders;