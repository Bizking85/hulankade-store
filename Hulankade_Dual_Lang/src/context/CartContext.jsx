import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    // Load initial cart from localStorage
    const [cart, setCart] = useState(() => {
        try {
            const savedCart = localStorage.getItem('hulankade_cart');
            return savedCart ? JSON.parse(savedCart) : [];
        } catch (e) {
            console.error("Failed to load cart", e);
            return [];
        }
    });

    // Save to localStorage whenever cart changes
    useEffect(() => {
        localStorage.setItem('hulankade_cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product, quantity = 1, notes = "") => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id && item.notes === notes);
            if (existingItem) {
                // Update quantity if item with same notes exists
                return prevCart.map(item =>
                    (item.id === product.id && item.notes === notes)
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }
            return [...prevCart, { ...product, quantity, notes }];
        });
    };

    const removeFromCart = (productId, notes) => {
        setCart(prevCart => prevCart.filter(item => !(item.id === productId && item.notes === notes)));
    };

    const updateQuantity = (productId, notes, newQuantity) => {
        if (newQuantity < 1) return;
        setCart(prevCart => prevCart.map(item =>
            (item.id === productId && item.notes === notes)
                ? { ...item, quantity: newQuantity }
                : item
        ));
    };

    const clearCart = () => setCart([]);

    const getCartTotal = () => {
        return cart.reduce((total, item) => {
            const price = item.discount > 0
                ? item.price * (1 - item.discount / 100)
                : item.price;
            return total + (price * item.quantity);
        }, 0);
    };

    const getCartCount = () => {
        return cart.reduce((count, item) => count + item.quantity, 0);
    };

    return (
        <CartContext.Provider value={{
            cart, addToCart, removeFromCart, updateQuantity, clearCart, getCartTotal, getCartCount
        }}>
            {children}
        </CartContext.Provider>
    );
};
