import { useContext } from 'react'
import ProductCard from '../components/ProductCard'
import { ProductManagementContext } from '../context/ProductManagementContext'

export default function Products(){
  const { products, loading } = useContext(ProductManagementContext)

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
        <h2 className="text-3xl mb-6 text-gray-100">Shop</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            <div className="text-gray-300">Loading products...</div>
          ) : (
            products.map(p => <ProductCard key={p.id || p._id} product={p} />)
          )}
        </div>
      </div>
    </div>
  )
}
