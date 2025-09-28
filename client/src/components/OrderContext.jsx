import React, { createContext, useState, useContext } from 'react';

const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
    const [orders, setOrders] = useState([]);

    // Function to place an order from cart
    const placeOrder = (cartItems, addressData, totalAmount, paymentMethod = 'Cash On Delivery') => {
        const newOrder = {
            _id: generateOrderId(),
            items: cartItems.map(item => ({
                productId: item.productId,
                quantity: item.quantity,
                size: item.sizeKey,
                pricePerItem: item.pricePerItem,
                // We'll get product details when displaying
            })),
            address: addressData,
            amount: totalAmount,
            paymentMethod: paymentMethod,
            isPaid: paymentMethod === 'Stripe', // Mock: Stripe paid immediately, COD pending
            status: 'Pending',
            createdAt: new Date().toISOString(),
        };

        setOrders(prevOrders => [newOrder, ...prevOrders]); // Add to beginning (newest first)
        return newOrder._id; // Return order ID for confirmation
    };

    // Generate a simple order ID
    const generateOrderId = () => {
        return 'ORD' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();
    };

    // Function to update order status (for admin/delivery updates)
    const updateOrderStatus = (orderId, newStatus) => {
        setOrders(prevOrders => 
            prevOrders.map(order => 
                order._id === orderId 
                    ? { ...order, status: newStatus }
                    : order
            )
        );
    };

    return (
        <OrderContext.Provider value={{ 
            orders, 
            placeOrder, 
            updateOrderStatus 
        }}>
            {children}
        </OrderContext.Provider>
    );
};

export const useOrders = () => useContext(OrderContext);