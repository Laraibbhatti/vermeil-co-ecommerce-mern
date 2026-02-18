import { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import { Link } from 'react-router-dom'

function resolveImage(src){
  if(!src) return '/placeholder.png'
  if(src.startsWith('http') || src.startsWith('//')) return src
  if(src.startsWith('/')) return src
  return `/${src}`
}

export default function Cart(){
  const { cart, removeFromCart, updateQty, total } = useContext(CartContext)

  return (
    <div
      className="min-h-screen py-12 relative"
      style={{
        backgroundImage: `
          url('https://www.hautetime.com/wp-content/uploads/2023/06/BULGari5.jpg'),
          url('https://katerinaperez.com/_ipx/f_webp&q_80&s_1600x868/https://api.katerinaperez.com/wp-content/uploads/2024/11/article_page_Bvlgari_Banner.jpg.webp'),
          url('https://images.prestigeonline.com/wp-content/uploads/sites/4/2025/04/08115438/271712_001_ful-scaled-e1741342334545-1.jpeg')
        `,
        backgroundRepeat: 'no-repeat, no-repeat, no-repeat',
        backgroundPosition: 'top center, center center, bottom center',
        backgroundSize: '100% auto, 100% auto, 100% auto'
      }}
    >
      {/* Light overlay */}
      <div className="absolute inset-0 bg-black/35"></div>

      <div className="relative container px-6">
        <h2 className="text-3xl mb-6 text-gray-100 relative z-10">Shopping Cart</h2>

        {cart.length === 0 ? (
          <div className="text-gray-300 relative z-10">
            Your cart is empty. <Link to="/products" className="text-luxury">Shop now</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">

            {/* Product list */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map(item => (
                <div key={item._id ?? item.id} className="flex items-center justify-between bg-white/20 backdrop-blur-lg p-4 rounded border border-gray-300/40">
                  <div className="flex items-center space-x-4">
                    <img
                      src={resolveImage(item.image)}
                      alt=""
                      className="w-20 h-20 object-cover rounded"
                      onError={(e)=>{ e.currentTarget.onerror = null; e.currentTarget.src = '/placeholder.png' }}
                    />
                    <div>
                      <div className="font-semibold text-luxury">{item.name}</div>
                      <div className="text-sm text-gray-200">PKR {(item.price ?? 0).toLocaleString()}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <input
                      type="number"
                      min={1}
                      value={item.qty ?? item.quantity ?? 1}
                      onChange={e => updateQty(item._id ?? item.id, Number(e.target.value))}
                      className="w-20 text-black p-1 rounded"
                    />
                    <button onClick={() => removeFromCart(item._id ?? item.id)} className="text-red-400 hover:text-red-300">Remove</button>
                  </div>
                </div>
              ))}
            </div>

            {/* Sticky subtotal */}
            <div className="bg-white/20 backdrop-blur-lg p-6 rounded border border-gray-300/40 sticky top-20 self-start">
              <div className="text-gray-200">Subtotal</div>
              <div className="text-2xl font-semibold mt-2 text-luxury">PKR {(total ?? 0).toLocaleString()}</div>
              <Link to="/checkout" className="block mt-6 bg-luxury text-black text-center py-2 rounded hover:bg-opacity-90">
                Checkout
              </Link>
            </div>

          </div>
        )}
      </div>
    </div>
  )
}
