import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Login from './pages/Login'
import Register from './pages/Register'
import AdminDashboard from './pages/AdminDashboard'
import Wishlist from './pages/Wishlist'
import Reviews from './pages/Reviews'
import Consultations from './pages/Consultations'
import AdminConsultations from './pages/AdminConsultations'
import StockManagement from './pages/StockManagement'

import { CartProvider } from './context/CartContext'
import { AuthProvider } from './context/AuthContext'
import { WishlistProvider } from './context/WishlistContext'
import { ReviewsProvider } from './context/ReviewsContext'
import { ProductManagementProvider } from './context/ProductManagementContext'

export default function App(){
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <ReviewsProvider>
            <ProductManagementProvider>
              <BrowserRouter>
                <div className="flex flex-col min-h-screen">
                  <Navbar />

                  <main className="flex-1">
                    <Routes>
                      <Route path='/' element={<Home />} />
                      <Route path='/about' element={<About />} />
                      <Route path='/products' element={<Products />} />
                      <Route path='/products/:id' element={<ProductDetails />} />
                      <Route path='/cart' element={<Cart />} />
                      <Route path='/checkout' element={<Checkout />} />
                      <Route path='/login' element={<Login />} />
                      <Route path='/register' element={<Register />} />
                      <Route path='/admin' element={<AdminDashboard />} />
                      <Route path='/wishlist' element={<Wishlist />} />
                      <Route path='/products/:productId/reviews' element={<Reviews />} />
                      <Route path='/consultations' element={<Consultations />} />
                      <Route path='/admin-consultations' element={<AdminConsultations />} />
                      <Route path='/stock-management' element={<StockManagement />} />
                    </Routes>
                  </main>

                  <Footer />
                </div>
              </BrowserRouter>
            </ProductManagementProvider>
          </ReviewsProvider>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  )
}
