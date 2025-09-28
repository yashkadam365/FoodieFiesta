import React, { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    // STATE: Now stores an array of cart items
    const [cartItems, setCartItems] = useState([]);

    // CALCULATED COUNT: Total quantity of all items
    const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    // ACTION: Add item (called from Menu)
    const addToCart = (product, sizeKey, pricePerItem) => {
        setCartItems(prevItems => {
            // Check if the item (product + size) already exists
            const existingItemIndex = prevItems.findIndex(
                item => item.productId === product._id && item.sizeKey === sizeKey
            );

            if (existingItemIndex > -1) {
                // If exists, increment quantity
                const newItems = [...prevItems];
                newItems[existingItemIndex].quantity += 1;
                return newItems;
            } else {
                // If new, add a new item object
                return [
                    ...prevItems,
                    {
                        productId: product._id,
                        sizeKey,
                        quantity: 1,
                        pricePerItem,
                    },
                ];
            }
        });
    };

    // ACTION: Update quantity or remove item (called from Cart)
    const updateCartItems = (newItems) => {
        setCartItems(newItems);
    };


    return (
        <CartContext.Provider value={{ cartItems, cartCount, addToCart, updateCartItems }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);