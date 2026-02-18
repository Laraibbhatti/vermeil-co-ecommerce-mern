import React, { useContext, useState, useEffect } from 'react';
import { ProductManagementContext } from '../context/ProductManagementContext';
import initialProducts from '../data/initialProducts';
import { ArrowUpIcon, ArrowDownIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function StockManagement() {
  const { products, initializeProducts, updateStock, createProduct } = useContext(ProductManagementContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');
  const [editError, setEditError] = useState('');

  useEffect(() => {
    // protect route: only allow logged-in users (admin) to access
    if (!user) {
      navigate('/login', { state: { from: '/stock-management', admin: true } })
      return
    }
    if (products.length === 0) {
      // only initialize if we actually have sample data
      if (initialProducts && initialProducts.length > 0) {
        initializeProducts(initialProducts);
      }
    }
  }, [user, products.length, initializeProducts, navigate]);

  const [seeding, setSeeding] = useState(false);

  const seedBackendProducts = async () => {
    if (!createProduct) return
    setSeeding(true)
    try {
      // create missing products on backend (match by name)
      for (const p of initialProducts) {
        const exists = products.find(x => x.name === p.name)
        if (!exists) {
          // send minimal payload expected by backend
          const payload = { ...p }
          await createProduct(payload)
        }
      }
    } catch (err) {
      console.error('Seeding failed', err)
    } finally {
      setSeeding(false)
    }
  }

  const filteredProducts = products.filter(p => {
    if (filter === 'in-stock') return p.stock > 0;
    if (filter === 'low-stock') return p.stock > 0 && p.stock < 10;
    if (filter === 'out-of-stock') return p.stock === 0;
    return true;
  });

  const stats = {
    total: products.length,
    totalStock: products.reduce((sum, p) => sum + p.stock, 0),
    lowStock: products.filter(p => p.stock > 0 && p.stock < 10).length,
    outOfStock: products.filter(p => p.stock === 0).length
  };

  const getStatus = (stock) => {
    if (stock === 0) return { label: 'Out of Stock', color: 'bg-red-100 text-red-800' };
    if (stock < 10) return { label: 'Low Stock', color: 'bg-yellow-100 text-yellow-800' };
    return { label: 'In Stock', color: 'bg-green-100 text-green-800' };
  };

  return (
    <div className="min-h-screen bg-black py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-white mb-2">📦 Stock Management</h1>
        <p className="text-gray-400 mb-8">Admin Dashboard - Inventory Control</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-zinc-900 rounded-lg shadow border border-zinc-800 p-6 hover:border-zinc-700 transition">
            <p className="text-gray-400 text-sm">Total Products</p>
            <p className="text-3xl font-bold text-white">{stats.total}</p>
          </div>
          <div className="bg-gray-800 rounded-lg shadow border border-gray-700 p-6 hover:border-amber-600 transition">
            <p className="text-gray-400 text-sm">Total Stock</p>
            <p className="text-3xl font-bold text-amber-400">{stats.totalStock}</p>
          </div>
          <div className="bg-zinc-900 rounded-lg shadow border border-zinc-800 p-6 hover:border-yellow-600 transition">
            <p className="text-gray-400 text-sm">Low Stock Items</p>
            <p className="text-3xl font-bold text-yellow-400">{stats.lowStock}</p>
          </div>
          <div className="bg-zinc-900 rounded-lg shadow border border-zinc-800 p-6 hover:border-red-600 transition">
            <p className="text-gray-400 text-sm">Out of Stock</p>
            <p className="text-3xl font-bold text-red-400">{stats.outOfStock}</p>
          </div>
        </div>

        <div className="flex gap-2 mb-6 flex-wrap">
          {[
            { value: 'all', label: 'All' },
            { value: 'in-stock', label: 'In Stock' },
            { value: 'low-stock', label: 'Low Stock' },
            { value: 'out-of-stock', label: 'Out of Stock' }
          ].map(btn => (
            <button
              key={btn.value}
              onClick={() => setFilter(btn.value)}
              className={`px-4 py-2 rounded transition ${filter === btn.value ? 'bg-amber-600 text-white border-amber-600' : 'bg-zinc-900 text-gray-300 border border-zinc-800 hover:border-zinc-700'}`}
            >
              {btn.label}
            </button>
          ))}
        </div>
        <div className="bg-zinc-900 rounded-lg shadow overflow-hidden border border-zinc-800">
          <table className="w-full">
            <thead className="bg-black border-b border-zinc-800">
              <tr>
                <th className="text-left px-6 py-3 font-semibold text-gray-200">Product</th>
                <th className="text-left px-6 py-3 font-semibold text-gray-200">Category</th>
                <th className="text-center px-6 py-3 font-semibold text-gray-200">Stock</th>
                <th className="text-left px-6 py-3 font-semibold text-gray-200">Actions</th>
                <th className="text-left px-6 py-3 font-semibold text-gray-200">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map(product => {
                const pid = product._id ?? product.id;
                const status = getStatus(product.stock);
                const isEditing = editingId === pid;
                return (
                  <tr key={pid} className="border-b border-zinc-800 hover:bg-zinc-900 transition">
                    <td className="px-6 py-4 text-gray-200">{product.name}</td>
                    <td className="px-6 py-4 text-gray-400">{product.category}</td>
                    <td className="px-6 py-4 text-center">
                      {isEditing ? (
                        <input
                          type="number"
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          className="w-20 border border-zinc-700 bg-zinc-900 text-white rounded px-2 py-1 text-center"
                          min="0"
                        />
                      ) : (
                        <span className="font-bold text-lg text-amber-400">{product.stock}</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        {!isEditing && (
                          <>
                            <button
                              onClick={() => updateStock(pid, Math.max(0, product.stock - 1))}
                              className="p-1 hover:bg-gray-600 rounded transition"
                            >
                              <ArrowDownIcon className="w-5 h-5 text-red-400" />
                            </button>
                            <button
                              onClick={() => updateStock(pid, product.stock + 1)}
                              className="p-1 hover:bg-gray-600 rounded transition"
                            >
                              <ArrowUpIcon className="w-5 h-5 text-green-400" />
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => {
                            if (isEditing) {
                              const num = parseInt(editValue);
                              if (isNaN(num) || num < 0) {
                                setEditError('Stock must be a non-negative number');
                                return;
                              }
                              updateStock(pid, num);
                              setEditingId(null);
                              setEditError('');
                            } else {
                              setEditingId(pid);
                              setEditValue(product.stock.toString());
                            }
                          }}
                          className="text-amber-400 font-semibold hover:text-amber-300 transition"
                        >
                          {isEditing ? 'Save' : 'Edit'}
                        </button>
                        {isEditing && (
                          <button onClick={() => setEditingId(null)} className="text-gray-500 hover:text-gray-300 transition">
                            <XMarkIcon className="w-5 h-5" />
                          </button>
                        )}
                        {isEditing && editError && (
                          <div className="text-red-400 text-sm mt-1">{editError}</div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${status.color}`}>
                        {status.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-8 bg-zinc-900 rounded-lg shadow border border-zinc-800 p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-200">📊 Stock Status Legend</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-3 bg-black rounded">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <p className="text-gray-300"><strong>In Stock:</strong> More than 10 units</p>
            </div>
            <div className="flex items-center gap-3 p-3 bg-black rounded">
              <div className="w-4 h-4 bg-yellow-500 rounded"></div>
              <p className="text-gray-300"><strong>Low Stock:</strong> 1-9 units</p>
            </div>
            <div className="flex items-center gap-3 p-3 bg-black rounded">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <p className="text-gray-300"><strong>Out of Stock:</strong> 0 units</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
