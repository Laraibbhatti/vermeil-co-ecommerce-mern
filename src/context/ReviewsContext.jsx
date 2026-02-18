import React, { createContext, useState, useEffect, useContext } from 'react';
import { productAPI } from '../config/api';
import { AuthContext } from './AuthContext';

export const ReviewsContext = createContext();

export const ReviewsProvider = ({ children }) => {
  // map productId -> array of reviews
  const [reviewsByProduct, setReviewsByProduct] = useState({});
  const [loading, setLoading] = useState(false);

  // load saved reviews map from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('vc_reviews');
    if (saved) {
      try {
        setReviewsByProduct(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved reviews', e);
      }
    }
  }, []);

  // clear reviews when user logs out
  const { user } = useContext(AuthContext);
  useEffect(() => {
    if (!user) {
      setReviewsByProduct({});
      localStorage.removeItem('vc_reviews');
    }
  }, [user]);

  // Fetch reviews for a specific product from backend (if available)
  const fetchReviewsForProduct = async (productId) => {
    if (!productId) return [];
    try {
      setLoading(true);
      const data = await productAPI.getProductById(productId);
      const product = data && (data.product || data);
      const fetched = Array.isArray(product?.reviews) ? product.reviews : [];
      // normalize each review and always replace existing bucket
      const normalized = fetched.map(r => ({
        id: r._id || r.id || Date.now(),
        ...r,
        productId: String(productId),
      }));
      setReviewsByProduct(prev => ({
        ...prev,
        [productId]: normalized,
      }));
      return normalized;
    } catch (error) {
      console.error('Error fetching product reviews:', error);
      // clear bucket on error? keep old maybe
      setReviewsByProduct(prev => ({ ...prev, [productId]: [] }));
      return [];
    } finally {
      setLoading(false);
    }
  };

  // Save to localStorage as backup whenever map changes
  useEffect(() => {
    localStorage.setItem('vc_reviews', JSON.stringify(reviewsByProduct));
  }, [reviewsByProduct]);

  const addReview = async (review) => {
    if (!review || !review.productId) throw new Error('Missing productId');
    const productId = String(review.productId);
    // simple validation
    if (typeof review.rating !== 'number' || review.rating < 1 || review.rating > 5) {
      throw new Error('Rating must be between 1 and 5');
    }
    if (!review.comment || review.comment.trim() === '') {
      throw new Error('Comment cannot be empty');
    }

    try {
      setLoading(true);
      // send to server first
      await productAPI.addReview(productId, {
        rating: review.rating,
        comment: review.comment,
        userName: review.userName || review.name || review.email,
      });
      // fetch updated list from server (ensures consistency)
      await fetchReviewsForProduct(productId);
    } catch (error) {
      console.error('Error adding review:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const removeReview = async (reviewId, productId) => {
    if (!productId) return;
    const pid = String(productId);
    // update local map immediately
    setReviewsByProduct(prev => {
      const bucket = prev[pid] || [];
      return {
        ...prev,
        [pid]: bucket.filter(r => String(r.id || r._id) !== String(reviewId)),
      };
    });
    // also request backend deletion (admin only)
    try {
      await productAPI.deleteReview(pid, reviewId);
      // refresh from server to ensure rating is accurate
      await fetchReviewsForProduct(pid);
    } catch (err) {
      console.error('Error deleting review on server:', err);
    }
  };

  const getProductReviews = (productId) => {
    if (!productId) return [];
    return reviewsByProduct[String(productId)] || [];
  };

  const getAverageRating = (productId) => {
    const productReviews = getProductReviews(productId);
    if (productReviews.length === 0) return 0;
    const sum = productReviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / productReviews.length).toFixed(1);
  };

  const clearReviews = () => {
    setReviewsByProduct({});
    localStorage.removeItem('vc_reviews');
  };

  return (
    <ReviewsContext.Provider value={{
      reviewsByProduct,
      loading,
      addReview,
      removeReview,
      getProductReviews,
      getAverageRating,
      fetchReviewsForProduct,
      clearReviews,
    }}>
      {children}
    </ReviewsContext.Provider>
  );
};
