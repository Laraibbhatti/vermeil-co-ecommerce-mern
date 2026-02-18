import { useState, useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { useNavigate, Link } from 'react-router-dom'

export default function Register(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useContext(AuthContext)
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    
    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }
    
    setLoading(true)
    try {
      await register({ name, email, password, confirmPassword })
      navigate('/')
    } catch (err) {
      setError(err.message || 'Registration failed')
      console.error('Registration error:', err)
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
        <h2 className="text-3xl mb-6 text-gray-100 text-center">Register</h2>
        <form onSubmit={submit} className="space-y-4 bg-white/20 backdrop-blur-lg p-6 rounded border border-gray-300/40">
          {error && <div className="bg-red-500 text-white p-2 rounded text-sm">{error}</div>}
          <input
            className="w-full p-2 rounded text-black"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Full Name"
            required
            disabled={loading}
          />
          <input
            className="w-full p-2 rounded text-black"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Email"
            type="email"
            required
            disabled={loading}
          />
          <input
            type="password"
            className="w-full p-2 rounded text-black"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Password"
            required
            disabled={loading}
          />
          <input
            type="password"
            className="w-full p-2 rounded text-black"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            placeholder="Confirm Password"
            required
            disabled={loading}
          />
          <button 
            className="bg-luxury text-black w-full py-2 rounded hover:bg-opacity-90 disabled:opacity-50"
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>
        <div className="mt-4 text-sm text-gray-300 text-center">
          Already have an account? <Link to="/login" className="bg-luxury text-black px-4 py-2 rounded font-semibold hover:bg-opacity-90">Login</Link>
        </div>
      </div>
    </div>
  )
}
