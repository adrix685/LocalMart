
import { createContext, useState, useCallback } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {

    // Load saved cart
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem("localmart_cart");
        return savedCart ? JSON.parse(savedCart) : [];
    });

    // Load saved orders
    const [orders, setOrders] = useState(() => {
        const savedOrders = localStorage.getItem("localmart_orders");
        return savedOrders ? JSON.parse(savedOrders) : [];
    });

    // Add product to cart
    const addToCart = (product) => {
        setCart((previousCart) => {
            const existingProduct = previousCart.find(
                (item) => item.id === product.id
            );

            const updatedCart = existingProduct
                ? previousCart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
                : [...previousCart, { ...product, quantity: 1 }];

            localStorage.setItem(
                "localmart_cart",
                JSON.stringify(updatedCart)
            );

            return updatedCart;
        });
    };

    // Update quantity
    const updateQuantity = (productId, amount) => {
        setCart((previousCart) => {
            const updatedCart = previousCart.map((item) =>
                item.id === productId
                    ? {
                        ...item,
                        quantity: Math.max(1, item.quantity + amount),
                    }
                    : item
            );

            localStorage.setItem(
                "localmart_cart",
                JSON.stringify(updatedCart)
            );

            return updatedCart;
        });
    };

    // Remove product
    const removeFromCart = (productId) => {
        setCart((previousCart) => {
            const updatedCart = previousCart.filter(
                (item) => item.id !== productId
            );

            localStorage.setItem(
                "localmart_cart",
                JSON.stringify(updatedCart)
            );

            return updatedCart;
        });
    };

    // Clear cart
    const clearCart = useCallback(() => {
        setCart([]);
        localStorage.removeItem("localmart_cart");
    }, []);

    // Save order
    const addOrder = (orderData) => {
        const newOrder = {
            ...orderData,
            id: Date.now(),
            date: new Date().toLocaleDateString(),
            status: "Placed",
        };

        setOrders((previousOrders) => {
            const updatedOrders = [...previousOrders, newOrder];

            localStorage.setItem(
                "localmart_orders",
                JSON.stringify(updatedOrders)
            );

            return updatedOrders;
        });
    };

    return (
        <CartContext.Provider
            value={{
                cart,
                orders,
                addOrder,
                addToCart,
                updateQuantity,
                removeFromCart,
                clearCart,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

