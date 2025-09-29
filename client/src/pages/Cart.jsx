import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../components/CartContext';
import { useOrders } from '../components/OrderContext';
import { assets } from '../assets/data.js';
import AddressPopup from '../components/AddressPopup';

const Cart = () => {
    const { cartItems, updateCartItems } = useCart();
    const { placeOrder } = useOrders();
    const navigate = useNavigate();

    // State for products data fetched from API
    const [productsData, setProductsData] = useState([]);
    const [loadingProducts, setLoadingProducts] = useState(true);

    // Address popup state
    const [isAddressPopupOpen, setIsAddressPopupOpen] = useState(false);
    const [savedAddress, setSavedAddress] = useState(null);
    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('Cash On Delivery');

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

    // Helper to look up full product details
    const getProductById = (id) => productsData.find(p => p._id === id);

    // --- Calculations ---
    const subtotal = useMemo(() => 
        cartItems.reduce((total, item) => total + (item.pricePerItem * item.quantity), 0),
        [cartItems]
    );

    const SHIPPING_FEE = 0.00;
    const TAX_RATE = 0.02;
    
    const calculatedTax = subtotal * TAX_RATE;
    const totalAmount = subtotal + SHIPPING_FEE + calculatedTax;
    
    const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const uniqueItemsCount = cartItems.length;

    // --- Handlers ---
    const updateQuantity = (productId, sizeKey, delta) => {
        const newCartItems = cartItems.map(item => {
            if (item.productId === productId && item.sizeKey === sizeKey) {
                const newQuantity = item.quantity + delta;
                return { ...item, quantity: Math.max(1, newQuantity) };
            }
            return item;
        }).filter(item => item.quantity > 0); 
        
        updateCartItems(newCartItems);
    };

    const handleRemoveItem = (productId, sizeKey) => {
        const newCartItems = cartItems.filter(item => !(item.productId === productId && item.sizeKey === sizeKey));
        updateCartItems(newCartItems);
    };

    const handleAddressChange = () => {
        setIsAddressPopupOpen(true);
    };

    const handleAddressSave = (addressData) => {
        setSavedAddress(addressData);
        setIsAddressPopupOpen(false);
    };

    const handleAddressPopupClose = () => {
        setIsAddressPopupOpen(false);
    };

    const handleProceedToOrder = () => {
        if (!savedAddress) {
            alert('Please add a delivery address before proceeding.');
            setIsAddressPopupOpen(true);
            return;
        }

        if (cartItems.length === 0) {
            alert('Your cart is empty!');
            return;
        }

        const orderId = placeOrder(cartItems, savedAddress, totalAmount, selectedPaymentMethod);
        updateCartItems([]);
        alert(`Order placed successfully! Order ID: ${orderId}`);
        navigate('/my-orders');
    };

    // Format address for display
    const formatAddress = (address) => {
        if (!address) return 'No address Found';
        return `${address.flatNumber}, ${address.area}, ${address.city}, ${address.state} - ${address.zipCode}`;
    };

    // --- Product Detail Row Component ---
    const CartItemRow = ({ item }) => {
        const productDetails = getProductById(item.productId);
        
        if (!productDetails) {
            return (
                <div className="flex items-center py-4 border-b border-gray-200 text-sm">
                    <div className="flex w-[60%] items-center space-x-4">
                        <img src={assets.logoImg} alt="Product" className="w-16 h-16 object-cover rounded-full shadow-md" />
                        <div className="flex-grow">
                            <h5 className="font-semibold text-gray-800">Loading product...</h5>
                            <p className="text-xs text-gray-500">Size: {item.sizeKey}</p>
                        </div>
                    </div>
                </div>
            );
        }

        const itemTotal = item.pricePerItem * item.quantity;
        const imageBaseUrl = 'http://localhost:3000';
        const imagePathFromDB = productDetails.images?.[0];
        const imageSrc = imagePathFromDB ? `${imageBaseUrl}${imagePathFromDB}` : assets.logoImg;

        return (
            <div className="flex items-center py-4 border-b border-gray-200 text-sm">
                <div className="flex w-[60%] items-center space-x-4">
                    <img 
                        src={imageSrc} 
                        alt={productDetails.title} 
                        className="w-16 h-16 object-cover rounded-full shadow-md"
                        onError={(e) => { e.target.src = assets.logoImg; }}
                    />
                    <div className="flex-grow">
                        <h5 className="font-semibold text-gray-800">{productDetails.title}</h5>
                        <p className="text-xs text-gray-500">Size: {item.sizeKey}</p>
                        
                        <div className='flex items-center space-x-1 mt-1'>
                            <button 
                                onClick={() => updateQuantity(item.productId, item.sizeKey, -1)}
                                className='bg-gray-100 p-1 rounded-md hover:bg-gray-200 transition-colors disabled:opacity-50'
                                disabled={item.quantity <= 1}
                            >
                                <img src={assets.minus} alt="Minus" className='w-4 h-4 invert-[30%]' />
                            </button>
                            <span className='font-medium text-gray-800 w-6 text-center'>{item.quantity}</span>
                            <button 
                                onClick={() => updateQuantity(item.productId, item.sizeKey, 1)}
                                className='bg-gray-100 p-1 rounded-md hover:bg-gray-200 transition-colors'
                            >
                                <img src={assets.plus} alt="Plus" className='w-4 h-4 invert-[30%]' />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="w-[20%] text-right font-medium text-gray-800">
                    ${itemTotal.toFixed(2)}
                </div>

                <div className="w-[20%] flex justify-end">
                    <button 
                        onClick={() => handleRemoveItem(item.productId, item.sizeKey)}
                        className="text-[color:var(--color-solid)] hover:text-[color:var(--color-solidOne)] transition-colors p-2 rounded-full"
                    >
                        <img src={assets.trash} alt="Remove" className='w-5 h-5 invert-[30%] hover:invert-[50%]' />
                    </button>
                </div>
            </div>
        );
    };

    // --- Render ---
    const headerOffsetStyle = "pt-32 pb-10 lg:pt-40";

    if (loadingProducts) {
        return (
            <div className={`bg-[color:var(--color-primary)] min-h-screen ${headerOffsetStyle}`}>
                <div className="max-padd-container text-center">
                    <h1 className="text-2xl font-bold text-gray-800">Loading cart...</h1>
                </div>
            </div>
        );
    }

    return (
        <>
            <AddressPopup 
                isOpen={isAddressPopupOpen}
                onClose={handleAddressPopupClose}
                onSave={handleAddressSave}
                currentAddress={savedAddress}
            />

            <div className={`bg-[color:var(--color-primary)] min-h-screen ${headerOffsetStyle}`}>
                <div className="max-padd-container">
                    
                    <h1 className="text-3xl font-extrabold text-gray-800 mb-2">CART <span className="text-[color:var(--color-solid)] font-bold">OVERVIEW</span></h1>
                    <div className="w-20 h-1 bg-[color:var(--color-solidOne)] mb-8"></div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"> 
                        
                        <div className="lg:col-span-8 bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                            <h2 className="text-xl font-bold mb-4 border-b pb-2 text-gray-700">Product Details ({uniqueItemsCount} Unique Items)</h2>
                            
                            {cartItems.length > 0 && (
                                <div className="flex text-sm font-semibold text-gray-600 border-b pb-2 uppercase">
                                    <div className="w-[60%]">Product Details</div>
                                    <div className="w-[20%] text-right">Subtotal</div>
                                    <div className="w-[20%] text-right">Action</div>
                                </div>
                            )}

                            {cartItems.length > 0 ? (
                                cartItems.map((item) => (
                                    <CartItemRow key={item.productId + item.sizeKey} item={item} />
                                ))
                            ) : (
                                <div className="text-center py-10 text-gray-500 text-lg">
                                    Your cart is empty. <Link to="/menu" className="text-[color:var(--color-solid)] hover:underline">Start ordering now!</Link>
                                </div>
                            )}
                        </div>

                        <div className="lg:col-span-4 bg-white p-6 rounded-xl shadow-lg border border-gray-100 h-fit">
                            <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-2">Order Details (<span className="text-[color:var(--color-solid)]">{cartCount}</span> Items)</h2>

                            {/* Shipping Address */}
                            <div className="mb-6">
                                <h3 className="font-semibold text-gray-700 mb-2">Where to ship your order?</h3>
                                {savedAddress ? (
                                    <div className="bg-gray-50 p-3 rounded-lg mb-2">
                                        <p className="text-sm text-gray-700 line-clamp-2">
                                            {formatAddress(savedAddress)}
                                        </p>
                                        <div className="flex items-center gap-2 mt-1 text-xs text-gray-600">
                                            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-medium">
                                                {savedAddress.addressType}
                                            </span>
                                            <span>{savedAddress.fullName}</span>
                                            <span>•</span>
                                            <span>{savedAddress.phoneNumber}</span>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex justify-between items-center text-sm text-gray-500 mb-2">
                                        <span>No address Found</span>
                                    </div>
                                )}
                                <button 
                                    onClick={handleAddressChange}
                                    className="text-[color:var(--color-solid)] hover:underline text-sm font-medium"
                                >
                                    {savedAddress ? 'Change Address' : 'Add Address'}
                                </button>
                            </div>

                            {/* Payment Method */}
                            <div className="mb-6 border-b pb-4">
                                <h3 className="font-semibold text-gray-700 mb-3">Payment Method</h3>
                                <div className="flex space-x-3">
                                    <button 
                                        onClick={() => setSelectedPaymentMethod('Cash On Delivery')}
                                        className={`px-3 py-1 text-xs font-semibold rounded-md shadow-md transition-colors ${
                                            selectedPaymentMethod === 'Cash On Delivery' 
                                                ? 'bg-[color:var(--color-solid)] text-white' 
                                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                        }`}
                                    >
                                        Cash On Delivery
                                    </button>
                                    <button 
                                        onClick={() => setSelectedPaymentMethod('Stripe')}
                                        className={`px-3 py-1 text-xs font-semibold rounded-md shadow-md transition-colors ${
                                            selectedPaymentMethod === 'Stripe' 
                                                ? 'bg-[color:var(--color-solid)] text-white' 
                                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                        }`}
                                    >
                                        Stripe
                                    </button>
                                </div>
                            </div>

                            {/* Totals Summary */}
                            <div className="space-y-3 text-gray-700">
                                <div className="flex justify-between">
                                    <span>Price</span>
                                    <span>${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Shipping Fee</span>
                                    <span>${subtotal === 0 ? (0).toFixed(2) : SHIPPING_FEE.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Tax (2%)</span>
                                    <span>${calculatedTax.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between pt-3 border-t border-gray-300 font-extrabold text-lg text-gray-800">
                                    <span>Total Amount</span>
                                    <span>${totalAmount.toFixed(2)}</span>
                                </div>
                            </div>

                            <button 
                                onClick={handleProceedToOrder}
                                disabled={cartItems.length === 0}
                                className="w-full mt-6 bg-[color:var(--color-solid)] hover:bg-[color:var(--color-solidOne)] text-white font-semibold py-3 rounded-lg transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                            >
                                Proceed to Order
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}

export default Cart;