import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [cantidades, setCantidades] = useState({});

    const addToCart = (libro, cantidad) => {
        setCart(prev => {
            const existe = prev.find(p => p.id === libro.id);

            if (existe) {
                return prev.map(p =>
                    p.id === libro.id
                        ? { ...p, cantidad_compra: cantidad }
                        : p
                );
            }

            return [...prev, { ...libro, cantidad_compra: cantidad }];
        });
    };

    const clearCart = () => setCart([]);

    return (
        <CartContext.Provider value={{ cart, addToCart, clearCart, setCart, cantidades, setCantidades }}>
            {children}
        </CartContext.Provider>
    );
};