import { useState, useContext } from 'react'
import { ProductManagementContext } from '../context/ProductManagementContext'

export default function AdminDashboard(){
  const { products, loading, createProduct, updateProduct, deleteProduct } = useContext(ProductManagementContext)
  const [form, setForm] = useState({name:'', price:'', category:'', material:'', stock:'', image:'', description:''})
  const [editing, setEditing] = useState(null)
  const [formError, setFormError] = useState('')

  const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value})

  const addProduct = async () => {
    setFormError('')
    if (!form.name || !form.price || !form.category) {
      setFormError('Name, price and category are required');
      return;
    }
    if (isNaN(Number(form.price)) || Number(form.price) < 0) {
      setFormError('Price must be a non-negative number');
      return;
    }
    try {
      const payload = { ...form, price: Number(form.price), stock: form.stock ? Number(form.stock) : 0 }
      await createProduct(payload)
      setForm({name:'', price:'', category:'', material:'', stock:'', image:'', description:''})
    } catch (err) {
      console.error('Add product failed', err)
      setFormError('Failed to add product');
    }
  }

  const startEdit = (p) => { setEditing(p._id || p.id); setForm({ ...p }) }
  const saveEdit = async () => {
    setFormError('')
    if (!form.name || !form.price || !form.category) {
      setFormError('Name, price and category are required');
      return;
    }
    if (isNaN(Number(form.price)) || Number(form.price) < 0) {
      setFormError('Price must be a non-negative number');
      return;
    }
    try {
      await updateProduct(editing, { ...form, price: Number(form.price), stock: form.stock ? Number(form.stock) : 0 })
      setEditing(null)
      setForm({name:'', price:'', category:'', material:'', stock:'', image:'', description:''})
    } catch (err) {
      console.error('Save edit failed', err)
      setFormError('Failed to save product');
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id)
    } catch (err) {
      console.error('Delete failed', err)
    }
  }

  const resolveImage = (src) => {
    if(!src) return '/placeholder.png'
    if(src.startsWith('http') || src.startsWith('//')) return src
    if(src.startsWith('/')) return src
    return `/${src}`
  }

  return (
    <div
      className="min-h-screen py-16 relative"
      style={{
        backgroundImage: `
          url('https://www.hautetime.com/wp-content/uploads/2023/06/BULGari5.jpg'),
          url('https://katerinaperez.com/_ipx/f_webp&q_80&s_1600x868/https://api.katerinaperez.com/wp-content/uploads/2024/11/article_page_Bvlgari_Banner.jpg.webp'),
          url('https://images.prestigeonline.com/wp-content/uploads/sites/4/2025/04/08115438/271712_001_ful-scaled-e1741342334545-1.jpeg')
        `,
        backgroundRepeat: 'no-repeat, no-repeat, no-repeat',
        backgroundPosition: 'top center, center center, bottom center',
        backgroundSize: '100% auto, 100% auto, 100% auto' // first image width increased to match others
      }}
    >
      {/* Light overlay for readability */}
      <div className="absolute inset-0 bg-black/35"></div>

      <div className="relative container mx-auto px-6">

        <h2 className="text-4xl font-serif text-luxury mb-8 text-center">Admin Dashboard</h2>

        {/* Add/Edit Form */}
        <div className="bg-white/20 backdrop-blur-lg p-6 rounded-lg mb-8 border border-gray-300/40 relative z-10">
          <h3 className="text-2xl font-semibold mb-4 text-gray-100">{editing ? 'Edit Product' : 'Add Product'}</h3>
          {formError && <div className="bg-red-500 text-white p-2 rounded mb-4 text-sm">{formError}</div>}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              className="p-2 text-black rounded border border-gray-400"
            />
            <input
              name="price"
              placeholder="Price"
              value={form.price}
              onChange={handleChange}
              className="p-2 text-black rounded border border-gray-400"
            />
            <input
              name="category"
              placeholder="Category"
              value={form.category}
              onChange={handleChange}
              className="p-2 text-black rounded border border-gray-400"
            />
            <input
              name="material"
              placeholder="Material"
              value={form.material}
              onChange={handleChange}
              className="p-2 text-black rounded border border-gray-400"
            />
            <input
              name="stock"
              placeholder="Stock"
              type="number"
              value={form.stock}
              onChange={handleChange}
              className="p-2 text-black rounded border border-gray-400"
              min="0"
            />
            <input
              name="image"
              placeholder="Image URL"
              value={form.image}
              onChange={handleChange}
              className="p-2 text-black rounded border border-gray-400"
            />
            <input
              name="description"
              placeholder="Short description"
              value={form.description}
              onChange={handleChange}
              className="p-2 text-black rounded border border-gray-400"
            />
          </div>

          <div className="mt-4">
            {editing ? (
              <>
                <button
                  onClick={saveEdit}
                  className="bg-luxury text-black px-4 py-2 rounded mr-2 hover:bg-opacity-90"
                >
                  Save
                </button>
                <button
                  onClick={() => {
                    setEditing(null)
                    setForm({name:'', price:'', category:'', material:'', stock:'', image:'', description:''})
                  }}
                  className="px-4 py-2 border rounded text-gray-100"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                onClick={addProduct}
                className="bg-luxury text-black px-4 py-2 rounded hover:bg-opacity-90"
              >
                Add Product
              </button>
            )}
          </div>
        </div>

        {/* Products List */}
        <div className="space-y-4 relative z-10">
          {loading ? (
            <div className="text-gray-300">Loading products...</div>
          ) : (
            products.map(p => (
              <div
                key={p.id || p._id}
                className="flex items-center justify-between bg-white/20 backdrop-blur-lg p-4 rounded-lg border border-gray-300/40"
              >
                <div className="flex items-center space-x-4">
                  <img
                    src={resolveImage(p.image)}
                    alt={p.name}
                    className="w-24 h-24 object-cover rounded border border-luxury/40"
                    onError={(e)=>{ e.currentTarget.onerror = null; e.currentTarget.src = '/placeholder.png' }}
                  />
                  <div>
                    <div className="font-semibold text-lg text-luxury">{p.name}</div>
                    <div className="text-gray-200">
                      PKR {(Number(p.price) || 0).toLocaleString()}
                    </div>
                    <div className="text-gray-200 text-sm">{p.description}</div>
                  </div>
                </div>
                <div className="space-x-2">
                  <button
                    onClick={() => startEdit(p)}
                    className="px-3 py-1 border rounded hover:bg-black/20 text-gray-100"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p._id || p.id)}
                    className="text-red-400 hover:text-red-300"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  )
}
