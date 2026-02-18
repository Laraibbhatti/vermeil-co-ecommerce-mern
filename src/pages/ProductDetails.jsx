import React, { useContext, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import { WishlistContext } from '../context/WishlistContext'
import { ReviewsContext } from '../context/ReviewsContext'
import { ProductManagementContext } from '../context/ProductManagementContext'
import { HeartIcon, StarIcon } from '@heroicons/react/24/solid'
import { HeartIcon as HeartOutlineIcon } from '@heroicons/react/24/outline'

function resolveImage(src){
  if (!src) return '/placeholder.png'
  if (src.startsWith('http') || src.startsWith('//')) return src
  if (src.startsWith('/')) return src
  return `/${src}`
}

export default function ProductDetails() {
  const { id } = useParams()
  const { products, loading } = useContext(ProductManagementContext)
  const product = products.find(p => String(p.id) === id || String(p._id) === id)
  const { addToCart } = useContext(CartContext)
  const { wishlist, addToWishlist, removeFromWishlist, isInWishlist } = useContext(WishlistContext)
  const { getProductReviews, getAverageRating, fetchReviewsForProduct } = useContext(ReviewsContext)

  if (loading) return <div className="container py-12 text-gray-300">Loading...</div>
  if (!product) return <div className="container py-12">Product not found</div>

  // always treat product id as string
  const pid = String(product._id || product.id || id)
  const reviews = getProductReviews(pid)
  const avgRating = getAverageRating(pid)

  // attempt to load server-side reviews for this product
  useEffect(() => {
    fetchReviewsForProduct(pid).catch(() => {})
  }, [pid]);
  const inWishlist = isInWishlist(product._id || product.id)

  const handleWishlistClick = () => {
    if (inWishlist) {
      removeFromWishlist(product._id || product.id)
    } else {
      addToWishlist(product)
    }
  }

  const renderStars = (count) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <StarIcon key={i} className={`w-4 h-4 ${i < count ? 'text-yellow-400' : 'text-gray-300'}`} />
    ))
  }

  return (
    <div
      className="min-h-screen py-12 relative"
      style={{
        backgroundImage: "url('https://cache2.senatus.net/files/myerscms/senatus_oF0aeI.jpeg?versionId=6NjoEtSFCK0oGjGzkomV0CGLUUc.S5yM')",
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'right center'
      }}
    >
      {/* Light overlay */}
      <div className="absolute inset-0 bg-black/45"></div>

      <div className="relative container px-6 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-black/30 backdrop-blur-lg p-6 rounded-lg">
          {/* Product Image */}
          <img
            src={resolveImage(product.image)}
            alt={product.name}
            className="w-full h-96 object-cover rounded-lg"
            onError={(e) => {
              e.currentTarget.onerror = null
              e.currentTarget.src = '/placeholder.png'
            }}
          />

          {/* Product Info */}
          <div>
            <h1 className="text-3xl text-luxury font-semibold">{product.name}</h1>
            <p className="text-gray-200 mt-2">{product.description}</p>
            
            {/* Rating */}
            {reviews.length > 0 && (
              <div className="flex items-center gap-2 mt-3">
                <div className="flex gap-1">{renderStars(Math.round(avgRating))}</div>
                <span className="text-sm text-gray-300">{avgRating} ({reviews.length} reviews)</span>
              </div>
            )}

            <div className="mt-6 text-2xl font-medium text-gray-100">
              PKR {(product?.price ?? 0).toLocaleString()}
            </div>
            <div className="mt-6 flex items-center space-x-4">
              <button
                onClick={() => addToCart(product)}
                className="bg-luxury text-black px-5 py-3 rounded hover:bg-opacity-90"
              >
                Add to Cart
              </button>
              <button
                onClick={handleWishlistClick}
                className="flex items-center space-x-2 border border-luxury text-luxury px-5 py-3 rounded hover:bg-luxury hover:text-black transition"
              >
                {inWishlist ? (
                  <>
                    <HeartIcon className="w-5 h-5" />
                    <span>Remove from Wishlist</span>
                  </>
                ) : (
                  <>
                    <HeartOutlineIcon className="w-5 h-5" />
                    <span>Add to Wishlist</span>
                  </>
                )}
              </button>
              <Link
                to="/checkout"
                className="text-gray-300 hover:text-luxury underline"
              >
                Buy Now
              </Link>
            </div>

            {/* Material Info */}
            <div className="mt-8 pt-6 border-t border-gray-600">
              <p className="text-gray-300 mb-2">
                <span className="font-semibold">Material:</span> {product.material}
              </p>
              <p className="text-gray-300">
                <span className="font-semibold">Category:</span> {product.category}
              </p>
            </div>

            {/* Reviews Section */}
            <div className="mt-8 pt-6 border-t border-gray-600">
              <h3 className="text-xl font-semibold text-luxury mb-3">Customer Reviews</h3>
              <p className="text-gray-300 mb-4">
                {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'} from customers
              </p>
              <Link
                to={`/products/${product._id || product.id}/reviews`}
                className="bg-luxury text-black px-4 py-2 rounded inline-block hover:bg-opacity-90 transition"
              >
                View & Leave Reviews
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
