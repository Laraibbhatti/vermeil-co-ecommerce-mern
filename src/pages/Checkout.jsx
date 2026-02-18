import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import { ProductManagementContext } from '../context/ProductManagementContext'
import { AuthContext } from '../context/AuthContext'

export default function Checkout(){
  const { cart, total, clearCart } = useContext(CartContext)
  const { decreaseStock } = useContext(ProductManagementContext)
  const { user } = useContext(AuthContext)
  const navigate = useNavigate()
  const [processing, setProcessing] = useState(false)
  const [success, setSuccess] = useState(false)

  const placeOrder = () => {
    if (!user) {
      navigate('/login', { state: { from: '/checkout' } })
      return
    }

    setProcessing(true)
    setTimeout(() => {
      // decrease stock for each item by qty
      try {
        cart.forEach(i => {
          const pid = i._id ?? i.id
          const qty = i.qty ?? i.quantity ?? 1
          if (pid) decreaseStock(pid, qty)
        })
      } catch (err) {
        console.error('Error decreasing stock on order:', err)
      }

      setProcessing(false)
      setSuccess(true)
      clearCart()
    }, 1000)
  }

  if (success) return (
    <div
      className="min-h-screen py-12 relative flex items-center justify-center"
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
      <div className="absolute inset-0 bg-black/35"></div>
      <div className="relative z-10 text-center text-gray-100">
        <h2 className="text-3xl text-luxury mb-4">Order Confirmed</h2>
        <p className="text-gray-300">Thank you for your purchase. This is a demo checkout — no payment was processed.</p>
      </div>
    </div>
  )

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

      <div className="relative container px-6 z-10">
        <h2 className="text-3xl mb-6 text-gray-100">Checkout</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Cart items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map(i => (
              <div key={i._id ?? i.id} className="flex items-center justify-between bg-white/20 backdrop-blur-lg p-4 rounded border border-gray-300/40">
                <div className="text-gray-100 font-semibold">{i.name}</div>
                <div className="text-gray-200">PKR {(i.price ?? 0).toLocaleString()} x {i.qty ?? i.quantity ?? 1}</div>
              </div>
            ))}
          </div>

          {/* Sticky total panel */}
          <div className="bg-white/20 backdrop-blur-lg p-6 rounded border border-gray-300/40 sticky top-20 self-start">
            <div className="text-gray-200">Total</div>
            <div className="text-2xl font-semibold mt-2 text-luxury">PKR {(total ?? 0).toLocaleString()}</div>
            <button
              disabled={processing || cart.length === 0}
              onClick={placeOrder}
              className="mt-6 bg-luxury text-black w-full py-2 rounded hover:bg-opacity-90"
            >
              {processing ? 'Processing...' : 'Place Order'}
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}
