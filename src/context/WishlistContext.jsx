import { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../config/supabase';
import { useAuth } from './AuthContext';

const WishlistContext = createContext({});

export const useWishlist = () => {
    const context = useContext(WishlistContext);
    if (!context) {
        throw new Error('useWishlist must be used within WishlistProvider');
    }
    return context;
};

export const WishlistProvider = ({ children }) => {
    const { user } = useAuth();
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user) {
            fetchWishlist();
        } else {
            // Load wishlist from localStorage for guest users
            const savedWishlist = localStorage.getItem('wishlist');
            if (savedWishlist) {
                setWishlist(JSON.parse(savedWishlist));
            }
        }
    }, [user]);

    const fetchWishlist = async () => {
        if (!user) return;

        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('wishlist')
                .select(`
          *,
          product:products(*)
        `)
                .eq('user_id', user.id);

            if (error) throw error;
            setWishlist(data || []);
        } catch (error) {
            console.error('Error fetching wishlist:', error);
        } finally {
            setLoading(false);
        }
    };

    const addToWishlist = async (product) => {
        try {
            if (user) {
                // Check if already in wishlist
                const exists = wishlist.find(item => item.product_id === product.id);
                if (exists) {
                    return { success: true, message: 'Already in wishlist' };
                }

                const { data, error } = await supabase
                    .from('wishlist')
                    .insert([
                        {
                            user_id: user.id,
                            product_id: product.id,
                        },
                    ])
                    .select(`
            *,
            product:products(*)
          `)
                    .single();

                if (error) throw error;
                setWishlist([...wishlist, data]);
                return { success: true, message: 'Added to wishlist' };
            } else {
                // Guest user - use localStorage
                const exists = wishlist.find(item => item.product_id === product.id);
                if (exists) {
                    return { success: true, message: 'Already in wishlist' };
                }

                const newItem = {
                    id: Date.now(),
                    product_id: product.id,
                    product,
                };
                const updatedWishlist = [...wishlist, newItem];
                setWishlist(updatedWishlist);
                localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
                return { success: true, message: 'Added to wishlist' };
            }
        } catch (error) {
            console.error('Error adding to wishlist:', error);
            return { success: false, error };
        }
    };

    const removeFromWishlist = async (productId) => {
        try {
            if (user) {
                const { error } = await supabase
                    .from('wishlist')
                    .delete()
                    .eq('user_id', user.id)
                    .eq('product_id', productId);

                if (error) throw error;
            }

            const updatedWishlist = wishlist.filter(item => item.product_id !== productId);
            setWishlist(updatedWishlist);
            if (!user) {
                localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
            }
            return { success: true, message: 'Removed from wishlist' };
        } catch (error) {
            console.error('Error removing from wishlist:', error);
            return { success: false, error };
        }
    };

    const isInWishlist = (productId) => {
        return wishlist.some(item => item.product_id === productId);
    };

    const toggleWishlist = async (product) => {
        if (isInWishlist(product.id)) {
            return await removeFromWishlist(product.id);
        } else {
            return await addToWishlist(product);
        }
    };

    const value = {
        wishlist,
        loading,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        toggleWishlist,
    };

    return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
};

export default WishlistContext;
