import React, { useContext, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ReviewsContext } from '../context/ReviewsContext';
import { ProductManagementContext } from '../context/ProductManagementContext';
import { StarIcon, TrashIcon } from '@heroicons/react/24/solid';

export default function Reviews() {
  const { productId } = useParams();
  const { addReview, getProductReviews, removeReview, fetchReviewsForProduct } = useContext(ReviewsContext);
  const [formData, setFormData] = useState({ name: '', email: '', rating: 5, comment: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  // treat id as string; avoid coercion mistakes
  const pid = productId;
  const { products } = useContext(ProductManagementContext);
  const product = products.find(p => String(p._id) === pid || String(p.id) === pid);
  const productReviews = getProductReviews(pid);

  React.useEffect(() => {
    // attempt to load server-side reviews for this product
    if (pid) {
      fetchReviewsForProduct(pid).catch(() => {});
    }
  }, [pid]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    // basic front-end validation
    if (!formData.comment.trim()) {
      setError('Please enter a comment');
      return;
    }
    const ratingNum = Number(formData.rating);
    if (!(ratingNum >= 1 && ratingNum <= 5)) {
      setError('Rating must be between 1 and 5');
      return;
    }

    try {
      await addReview({ ...formData, productId: pid, rating: ratingNum, userName: formData.name });
      setFormData({ name: '', email: '', rating: 5, comment: '' });
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    } catch (err) {
      setError(err.message || 'Failed to submit review');
    }
  };

  const avgRating = productReviews.length > 0
    ? (productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length).toFixed(1)
    : 0;

  return (
    <div className="min-h-screen bg-black py-12">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-white mb-2">⭐ Reviews for {product?.name || pid}</h1>
        <p className="text-gray-400 mb-8">Average Rating: <span className="text-amber-400 font-bold">{avgRating}</span> ⭐ ({productReviews.length} reviews)</p>

        {submitted && <div className="bg-green-900 border border-green-700 text-green-200 p-4 rounded mb-8">✓ Thank you for your review!</div>}
        {error && <div className="bg-red-900 border border-red-700 text-red-200 p-4 rounded mb-8">{error}</div>}

        <div className="bg-zinc-900 rounded-lg shadow border border-zinc-800 p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-6 text-white">💬 Leave a Review</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-300 font-semibold mb-2">Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full border border-zinc-700 bg-black text-white rounded px-4 py-2 focus:border-amber-600 focus:outline-none" />
            </div>
            <div className="mb-4">
              <label className="block text-gray-300 font-semibold mb-2">Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full border border-zinc-700 bg-black text-white rounded px-4 py-2 focus:border-amber-600 focus:outline-none" />
            </div>
            <div className="mb-4">
              <label className="block text-gray-300 font-semibold mb-2">Rating</label>
              <select name="rating" value={formData.rating} onChange={handleChange} className="w-full border border-zinc-700 bg-black text-white rounded px-4 py-2 focus:border-amber-600 focus:outline-none">
                <option value={5}>⭐⭐⭐⭐⭐ Excellent</option>
                <option value={4}>⭐⭐⭐⭐ Good</option>
                <option value={3}>⭐⭐⭐ Average</option>
                <option value={2}>⭐⭐ Poor</option>
                <option value={1}>⭐ Terrible</option>
              </select>
            </div>
            <div className="mb-6">
              <label className="block text-gray-300 font-semibold mb-2">Comment</label>
              <textarea name="comment" value={formData.comment} onChange={handleChange} required rows="5" className="w-full border border-zinc-700 bg-black text-white rounded px-4 py-2 placeholder-gray-600 focus:border-amber-600 focus:outline-none"></textarea>
            </div>
            <button type="submit" className="bg-amber-600 text-white px-6 py-2 rounded hover:bg-amber-700 transition">✓ Submit Review</button>
          </form>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-6 text-white">📝 All Reviews</h2>
          {productReviews.length === 0 ? (
            <p className="text-gray-400">No reviews yet. Be the first to review!</p>
          ) : (
            <div className="space-y-4">
              {productReviews.map((review) => (
                <div key={review.id || review._id} className="bg-zinc-900 rounded-lg shadow border border-zinc-800 p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-white">{review.userName || review.name || review.author}</h3>
                      <p className="text-sm text-gray-400">{new Date(review.createdAt || review.date || Date.now()).toLocaleDateString()}</p>
                    </div>
                    {/* Only admins may delete reviews */}
                    {JSON.parse(localStorage.getItem('vc_user') || 'null')?.role === 'admin' && (
                      <button onClick={() => removeReview(review._id || review.id, pid)} className="text-red-400 hover:text-red-300 transition">
                        <TrashIcon className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                  <div className="flex items-center mb-3">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className={`w-4 h-4 ${i < (review.rating || 0) ? 'text-amber-400' : 'text-gray-600'}`} />
                    ))}
                  </div>
                  <p className="text-gray-300">{review.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
