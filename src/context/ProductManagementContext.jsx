import React, { createContext, useState, useEffect } from 'react';
import { productAPI } from '../config/api';

export const ProductManagementContext = createContext();

export const ProductManagementProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch products from API on mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await productAPI.getAllProducts();
        setProducts(Array.isArray(data) ? data : (data.products || []));
      } catch (error) {
        console.error('Error fetching products:', error);
        // Fallback to localStorage if API fails
        const saved = localStorage.getItem('vc_products');
        if (saved) {
          setProducts(JSON.parse(saved));
        }
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Save to localStorage as backup
  useEffect(() => {
    localStorage.setItem('vc_products', JSON.stringify(products));
  }, [products]);

  const initializeProducts = (initialProducts) => {
    if (products.length === 0) {
      setProducts(() => initialProducts);
    }
  };

  const getStock = (productId) => {
    const product = products.find(p => p.id === productId || p._id === productId);
    return product ? product.stock : 0;
  };

  const updateStock = async (productId, newStock) => {
    try {
      const safeStock = Math.max(0, Number(newStock) || 0);
      // Update locally first (functional update to avoid stale closures)
      setProducts(prev => prev.map(p => 
        (p.id === productId || p._id === productId) ? { ...p, stock: safeStock } : p
      ));
      
      // Sync with API
      await productAPI.updateProduct(productId, { stock: safeStock });
    } catch (error) {
      console.error('Error updating stock:', error);
    }
  };

  const decreaseStock = async (productId, quantity = 1) => {
    try {
      setProducts(prev => {
        const product = prev.find(p => p.id === productId || p._id === productId);
        if (!product) return prev;
        const newStock = Math.max(0, product.stock - quantity);
        // call updateStock to sync with API
        updateStock(productId, newStock).catch(err => console.error(err));
        return prev.map(p => (p.id === productId || p._id === productId) ? { ...p, stock: newStock } : p);
      });
    } catch (error) {
      console.error('Error decreasing stock:', error);
    }
  };

  const increaseStock = async (productId, quantity = 1) => {
    try {
      setProducts(prev => {
        const product = prev.find(p => p.id === productId || p._id === productId);
        if (!product) return prev;
        const newStock = product.stock + quantity;
        updateStock(productId, newStock).catch(err => console.error(err));
        return prev.map(p => (p.id === productId || p._id === productId) ? { ...p, stock: newStock } : p);
      });
    } catch (error) {
      console.error('Error increasing stock:', error);
    }
  };

  const isInStock = (productId) => {
    return getStock(productId) > 0;
  };

  const updateProductPrice = async (productId, newPrice) => {
    try {
      setProducts(prev => prev.map(p => 
        (p.id === productId || p._id === productId) ? { ...p, price: newPrice } : p
      ));
      await productAPI.updateProduct(productId, { price: newPrice });
    } catch (error) {
      console.error('Error updating price:', error);
      throw error;
    }
  };

  const createProduct = async (productData) => {
    if (!productData.name || !productData.category || productData.price == null || productData.price < 0) {
      throw new Error('Invalid product data');
    }
    try {
      const response = await productAPI.createProduct(productData);
      setProducts(prev => [...prev, response]);
      return response;
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  };

  const updateProduct = async (productId, updates) => {
    try {
      setProducts(prev => prev.map(p => (p.id === productId || p._id === productId) ? { ...p, ...updates } : p));
      await productAPI.updateProduct(productId, updates);
    } catch (error) {
      console.error('Error updating product:', error);
      throw error;
    }
  };

  const deleteProduct = async (productId) => {
    try {
      await productAPI.deleteProduct(productId);
      setProducts(prev => prev.filter(p => p.id !== productId && p._id !== productId));
    } catch (error) {
      console.error('Error deleting product:', error);
      throw error;
    }
  };

  return (
    <ProductManagementContext.Provider value={{ 
      products, 
      loading,
      initializeProducts, 
      getStock, 
      updateStock, 
      decreaseStock, 
      increaseStock, 
      isInStock,
      updateProductPrice,
      updateProduct,
      createProduct,
      deleteProduct
    }}>
      {children}
    </ProductManagementContext.Provider>
  );
};
