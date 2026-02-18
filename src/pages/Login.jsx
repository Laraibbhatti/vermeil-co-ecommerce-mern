import { useState, useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { useNavigate, Link, useLocation } from 'react-router-dom'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const location = useLocation()
  const [loginType, setLoginType] = useState(location.state && location.state.admin ? 'admin' : 'user') // 'user' or 'admin'
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const from = location.state && location.state.from
      if (loginType === 'admin') {
        await login('admin@vermeil.com', password)
        navigate(from || '/stock-management')
      } else {
        await login(email, password)
        navigate(from || '/')
      }
    } catch (err) {
      setError(err.message || 'Login failed')
      console.error('Login error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center relative"
      style={{
        backgroundImage: "url('https://www.thejewelleryeditor.com/media/images_thumbnails/filer_public_thumbnails/filer_public/0d/67/0d67a1e7-e2fa-4973-afd1-9f09c49a080b/bulgari-mediterranean-reverie-sapphire-necklace.jpg__1536x0_q75_crop-scale_subsampling-2_upscale-false.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative z-10 w-full max-w-md px-6">
        <h2 className="text-3xl mb-8 text-gray-100 text-center">Welcome</h2>
        
        {/* Login Type Selection */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setLoginType('user')}
            className={`flex-1 py-3 rounded font-semibold transition ${
              loginType === 'user'
                ? 'bg-amber-600 text-white'
                : 'bg-white/20 text-gray-100 border border-gray-300/40'
            }`}
          >
            👤 User Login
          </button>
          <button
            onClick={() => setLoginType('admin')}
            className={`flex-1 py-3 rounded font-semibold transition ${
              loginType === 'admin'
                ? 'bg-red-600 text-white'
                : 'bg-white/20 text-gray-100 border border-gray-300/40'
            }`}
          >
            🔐 Admin Login
          </button>
        </div>

        {/* Form */}
        <form onSubmit={submit} className="space-y-4 bg-white/20 backdrop-blur-lg p-6 rounded border border-gray-300/40">
          {error && <div className="bg-red-500 text-white p-2 rounded text-sm">{error}</div>}
          {loginType === 'user' && (
            <>
              <input
                className="w-full p-3 rounded text-black placeholder-gray-500 disabled:opacity-50"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Email"
                required
                disabled={loading}
              />
              <input
                type="password"
                className="w-full p-3 rounded text-black placeholder-gray-500 disabled:opacity-50"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Password"
                required
                disabled={loading}
              />
            </>
          )}
          
          {loginType === 'admin' && (
            <>
              <div className="p-3 bg-red-500/20 border border-red-500/40 rounded text-red-100 text-sm">
                <p className="font-semibold mb-1">Admin Dashboard Access</p>
                <p>Enter admin password to access inventory management</p>
              </div>
              <input
                type="password"
                className="w-full p-3 rounded text-black placeholder-gray-500 disabled:opacity-50"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Admin Password"
                required
                disabled={loading}
              />
            </>
          )}
          
          <button 
            className={`w-full py-3 rounded font-semibold transition disabled:opacity-50 ${
              loginType === 'admin'
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-amber-600 hover:bg-amber-700 text-white'
            }`}
            disabled={loading}
          >
            {loading ? 'Logging in...' : (loginType === 'admin' ? '🔐 Login as Admin' : '👤 Login as User')}
          </button>
        </form>

        {loginType === 'user' && (
          <div className="mt-4 text-sm text-gray-300 flex items-center justify-center space-x-3">
            <span>Don't have an account?</span>
            <Link to="/register" className="bg-amber-600 text-white px-4 py-2 rounded font-semibold hover:bg-amber-700">Register</Link>
          </div>
        )}

        <div className="text-gray-400 text-xs mt-6 text-center p-3 bg-white/10 rounded">
          {loginType === 'admin' ? (
            <p>Admin credentials are required. Contact administrator.</p>
          ) : (
            <>
              <p className="mb-2">Demo User: any email</p>
              <p>Example: customer@example.com</p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
