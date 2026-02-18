import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'

function resolveImage(src){
  if(!src) return '/placeholder.png'
  if(src.startsWith('http') || src.startsWith('//')) return src
  if(src.startsWith('/')) return src
  return `/${src}`
}

export default function ProductCard({ product }){
  const { addToCart } = useContext(CartContext)
  const productIdForLink = product._id || product.id
  return (
    <div className="card">
      <img
        src={resolveImage(product.image)}
        alt={product.name}
        className="h-64 w-full object-cover"
        onError={(e)=>{ e.currentTarget.onerror = null; e.currentTarget.src = '/placeholder.png' }}
      />
      <div className="p-4">
        <h3 className="text-xl text-luxury font-semibold">{product?.name}</h3>
        <p className="text-sm text-gray-300 mt-1">{product?.material} • {product?.category}</p>
        <div className="flex items-center justify-between mt-4">
          <div>
            <div className="text-lg font-medium">PKR {(product?.price ?? 0).toLocaleString()}</div>
            <Link to={`/products/${productIdForLink}`} className="text-sm text-gray-400 hover:text-luxury">View</Link>
          </div>
          <button onClick={()=>addToCart(product)} className="bg-luxury text-black px-4 py-2 rounded">Add</button>
        </div>
      </div>
    </div>
  )
}
