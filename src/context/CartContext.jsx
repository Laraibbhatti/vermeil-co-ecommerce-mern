import React, { createContext, useState, useEffect } from 'react'
import { cartAPI } from '../config/api'

export const CartContext = createContext()

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([])
  const [loading, setLoading] = useState(false)

  // Fetch cart from API on mount
  useEffect(() => {
    const fetchCart = async () => {
      try {
        setLoading(true)
        const data = await cartAPI.getCart()
        // API returns { success: true, cart: { items: [...] } }
        if (Array.isArray(data)) {
          setCart(data)
        } else if (data && data.cart) {
          setCart(Array.isArray(data.cart) ? data.cart : (data.cart.items || []))
        } else {
          setCart(data.items || [])
        }
      } catch (error) {
        console.error('Error fetching cart:', error)
        // Fallback to localStorage
        try {
          const saved = JSON.parse(localStorage.getItem('vc_cart'))
          setCart(saved || [])
        } catch {
          setCart([])
        }
      } finally {
        setLoading(false)
      }
    }
    fetchCart()
  }, [])

  // Save to localStorage as backup
  useEffect(() => {
    localStorage.setItem('vc_cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = async (product) => {
    try {
      // Update locally first for instant UI feedback
      const pid = product?._id ?? product?.id
      setCart(prev => {
        if (pid != null) {
          const found = prev.find(p => String(p?._id ?? p?.id) === String(pid))
          if (found) return prev.map(p => (String(p?._id ?? p?.id) === String(pid)) ? { ...p, qty: (p.qty || p.quantity || 0) + 1 } : p)
          return [...prev, { ...product, qty: product.qty || product.quantity || 1 }]
        }
        // No stable id from product: match by name as a best-effort fallback
        const foundByName = prev.find(p => p.name === product.name)
        if (foundByName) return prev.map(p => p.name === product.name ? { ...p, qty: (p.qty || p.quantity || 0) + 1 } : p)
        return [...prev, { ...product, qty: product.qty || product.quantity || 1 }]
      })
      
      // Sync with API only when we have a backend ObjectId
      const backendId = product._id || product.id
      const isObjectId = typeof backendId === 'string' && /^[0-9a-fA-F]{24}$/.test(backendId)
      if (isObjectId) {
        // backend expects `quantity` field
        await cartAPI.addToCart({ productId: backendId, quantity: 1 })
      } else {
        // local-only product (e.g. seeded demo data) — keep cart in local state/localStorage
        console.debug('Skipping backend cart sync for local product id:', backendId)
      }
    } catch (error) {
      console.error('Error adding to cart:', error)
      throw error
    }
  }

  const removeFromCart = async (id) => {
    try {
      setCart(prev => prev.filter(p => String(p?._id ?? p?.id) !== String(id)))
      // Only call backend if id looks like an ObjectId
      const isObjectId = typeof id === 'string' && /^[0-9a-fA-F]{24}$/.test(id)
      if (isObjectId) await cartAPI.removeFromCart(id)
    } catch (error) {
      console.error('Error removing from cart:', error)
      throw error
    }
  }

  const updateQty = async (id, qty) => {
    try {
      setCart(prev => prev.map(p => (String(p?._id ?? p?.id) === String(id)) ? { ...p, qty } : p))
      // Only call backend for backend-stored carts
      const isObjectId = typeof id === 'string' && /^[0-9a-fA-F]{24}$/.test(id)
      if (isObjectId) await cartAPI.updateCart({ productId: id, quantity: qty })
    } catch (error) {
      console.error('Error updating quantity:', error)
      throw error
    }
  }

  const clearCart = async () => {
    try {
      setCart([])
      // Clear server cart only if user has a backend cart (heuristic)
      await cartAPI.clearCart()
    } catch (error) {
      console.error('Error clearing cart:', error)
      throw error
    }
  }

  const total = cart.reduce((s, i) => s + ((i.price || 0) * (i.qty || i.quantity || 1)), 0)

  return (
    <CartContext.Provider value={{ cart, loading, addToCart, removeFromCart, updateQty, clearCart, total }}>
      {children}
    </CartContext.Provider>
  )
}
