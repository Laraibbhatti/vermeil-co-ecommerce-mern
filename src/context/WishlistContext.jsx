import React, { createContext, useState, useEffect } from 'react';
import { wishlistAPI } from '../config/api';

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch wishlist from API on mount
  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        setLoading(true);
        const data = await wishlistAPI.getWishlist();
        setWishlist(Array.isArray(data) ? data : (data.items || []));
      } catch (error) {
        console.error('Error fetching wishlist:', error);
        // Fallback to localStorage
        const saved = localStorage.getItem('vc_wishlist');
        if (saved) {
          setWishlist(JSON.parse(saved));
        }
      } finally {
        setLoading(false);
      }
    };
    fetchWishlist();
  }, []);

  // Save to localStorage as backup
  useEffect(() => {
    localStorage.setItem('vc_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const addToWishlist = async (product) => {
    try {
      const pid = product._id || product.id
      if (!wishlist.find(item => (item._id || item.id) === pid)) {
        setWishlist(prev => [...prev, product]);
        await wishlistAPI.addToWishlist(pid);
      }
    } catch (error) {
      console.error('Error adding to wishlist:', error);
      throw error;
    }
  };

  const removeFromWishlist = async (productId) => {
    try {
      const pid = productId;
      setWishlist(prev => prev.filter(item => String(item._id || item.id) !== String(pid)));
      await wishlistAPI.removeFromWishlist(pid);
    } catch (error) {
      console.error('Error removing from wishlist:', error);
      throw error;
    }
  };

  const isInWishlist = (productId) => {
    return wishlist.some(item => String(item.id || item._id) === String(productId));
  };

  const clearWishlist = async () => {
    try {
      setWishlist([]);
      // Note: You may need to implement a clearWishlist API endpoint
    } catch (error) {
      console.error('Error clearing wishlist:', error);
      throw error;
    }
  };

  return (
    <WishlistContext.Provider value={{ wishlist, loading, addToWishlist, removeFromWishlist, isInWishlist, clearWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};
