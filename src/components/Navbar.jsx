import { Link, NavLink } from 'react-router-dom'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import { AuthContext } from '../context/AuthContext'
import { WishlistContext } from '../context/WishlistContext'
import { HeartIcon } from '@heroicons/react/24/solid'

export default function Navbar(){
  const { cart } = useContext(CartContext)
  const { user, logout } = useContext(AuthContext)
  const { wishlist } = useContext(WishlistContext)

  return (
    <nav className="w-full bg-black border-b border-gray-900">
      <div className="container flex items-center justify-between py-4">
        <Link to="/" className="text-2xl">
          💎
        </Link>

        <div className="flex items-center space-x-6">
          <NavLink to="/" end className={({isActive}) => isActive ? 'text-luxury' : 'hover:text-luxury'}>
            Home
          </NavLink>

          <NavLink to="/products" className={({isActive}) => isActive ? 'text-luxury' : 'hover:text-luxury'}>
            Shop
          </NavLink>

          {/* ✅ About added */}
          <NavLink to="/about" className={({isActive}) => isActive ? 'text-luxury' : 'hover:text-luxury'}>
            About
          </NavLink>

          <NavLink to="/consultations" className={({isActive}) => isActive ? 'text-luxury' : 'hover:text-luxury'}>
            Consultations
          </NavLink>

          {/* ✅ Admin links only show for admin users */}
          {user?.role === 'admin' && (
            <>
              <NavLink to="/admin" className={({isActive}) => isActive ? 'text-luxury' : 'hover:text-luxury'}>
                📊 Dashboard
              </NavLink>

              <NavLink to="/stock-management" className={({isActive}) => isActive ? 'text-luxury' : 'hover:text-luxury'}>
                📦 Stock
              </NavLink>
            </>
          )}

          {/* ✅ User links only show for non-admin users */}
          {user?.role !== 'admin' && (
            <NavLink to="/wishlist" className={({isActive}) => isActive ? 'text-luxury' : 'hover:text-luxury flex items-center space-x-1'}>
              <HeartIcon className="w-5 h-5" />
              <span>({wishlist.length})</span>
            </NavLink>
          )}

          <NavLink to="/cart" className={({isActive}) => isActive ? 'text-luxury' : 'hover:text-luxury'}>
            Cart ({cart.length})
          </NavLink>

          {user ? (
            <div className="flex items-center space-x-3">
              <span className={`text-sm px-2 py-1 rounded ${user.role === 'admin' ? 'bg-red-600 text-white' : 'text-gray-300'}`}>
                {user.role === 'admin' ? '🔐 Admin' : '👤 ' + user.name}
              </span>
              <button
                onClick={logout}
                className="px-3 py-1 text-black transition rounded bg-luxury hover:bg-opacity-90"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="px-3 py-1 transition bg-transparent border rounded border-luxury hover:bg-luxury/20"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
