import { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../config/supabase';
import { useAuth } from './AuthContext';
import { DELIVERY_CHARGES, FREE_DELIVERY_THRESHOLD } from '../utils/constants';

const CartContext = createContext({});

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within CartProvider');
    }
    return context;
};

export const CartProvider = ({ children }) => {
    const { user } = useAuth();
    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user) {
            fetchCart();
        } else {
            // Load cart from localStorage for guest users
            const savedCart = localStorage.getItem('cart');
            if (savedCart) {
                setCart(JSON.parse(savedCart));
            }
        }
    }, [user]);

    const fetchCart = async () => {
        if (!user) return;

        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('cart')
                .select(`
          *,
          product:products(*)
        `)
                .eq('user_id', user.id);

            if (error) throw error;
            setCart(data || []);
        } catch (error) {
            console.error('Error fetching cart:', error);
        } finally {
            setLoading(false);
        }
    };

    const addToCart = async (product, quantity = 1, selectedSize = null, selectedColor = null) => {
        try {
            if (user) {
                // Check if item already exists in cart
                const existingItem = cart.find(
                    item => item.product_id === product.id &&
                        item.size === selectedSize &&
                        item.color === selectedColor
                );

                if (existingItem) {
                    return await updateQuantity(existingItem.id, existingItem.quantity + quantity);
                }

                const { data, error } = await supabase
                    .from('cart')
                    .insert([
                        {
                            user_id: user.id,
                            product_id: product.id,
                            quantity,
                            size: selectedSize,
                            color: selectedColor,
                        },
                    ])
                    .select(`
            *,
            product:products(*)
          `)
                    .single();

                if (error) throw error;
                setCart([...cart, data]);
                return { success: true };
            } else {
                // Guest user - use localStorage
                const newItem = {
                    id: Date.now(),
                    product_id: product.id,
                    product,
                    quantity,
                    size: selectedSize,
                    color: selectedColor,
                };
                const updatedCart = [...cart, newItem];
                setCart(updatedCart);
                localStorage.setItem('cart', JSON.stringify(updatedCart));
                return { success: true };
            }
        } catch (error) {
            console.error('Error adding to cart:', error);
            return { success: false, error };
        }
    };

    const updateQuantity = async (cartItemId, newQuantity) => {
        try {
            if (newQuantity <= 0) {
                return await removeFromCart(cartItemId);
            }

            if (user) {
                const { data, error } = await supabase
                    .from('cart')
                    .update({ quantity: newQuantity })
                    .eq('id', cartItemId)
                    .select(`
            *,
            product:products(*)
          `)
                    .single();

                if (error) throw error;
                setCart(cart.map(item => item.id === cartItemId ? data : item));
            } else {
                const updatedCart = cart.map(item =>
                    item.id === cartItemId ? { ...item, quantity: newQuantity } : item
                );
                setCart(updatedCart);
                localStorage.setItem('cart', JSON.stringify(updatedCart));
            }
            return { success: true };
        } catch (error) {
            console.error('Error updating quantity:', error);
            return { success: false, error };
        }
    };

    const removeFromCart = async (cartItemId) => {
        try {
            if (user) {
                const { error } = await supabase
                    .from('cart')
                    .delete()
                    .eq('id', cartItemId);

                if (error) throw error;
            }

            const updatedCart = cart.filter(item => item.id !== cartItemId);
            setCart(updatedCart);
            if (!user) {
                localStorage.setItem('cart', JSON.stringify(updatedCart));
            }
            return { success: true };
        } catch (error) {
            console.error('Error removing from cart:', error);
            return { success: false, error };
        }
    };

    const clearCart = async () => {
        try {
            if (user) {
                const { error } = await supabase
                    .from('cart')
                    .delete()
                    .eq('user_id', user.id);

                if (error) throw error;
            }

            setCart([]);
            localStorage.removeItem('cart');
            return { success: true };
        } catch (error) {
            console.error('Error clearing cart:', error);
            return { success: false, error };
        }
    };

    const getCartTotal = () => {
        return cart.reduce((total, item) => {
            const price = item.product?.price || 0;
            return total + (price * item.quantity);
        }, 0);
    };

    const getCartCount = () => {
        return cart.reduce((count, item) => count + item.quantity, 0);
    };

    const getDeliveryCharges = () => {
        const total = getCartTotal();
        return total >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_CHARGES;
    };

    const getFinalTotal = () => {
        return getCartTotal() + getDeliveryCharges();
    };

    const value = {
        cart,
        loading,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        getCartTotal,
        getCartCount,
        getDeliveryCharges,
        getFinalTotal,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartContext;
