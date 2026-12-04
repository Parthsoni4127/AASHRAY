import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, Eye, EyeOff, ArrowRight, AlertCircle } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export default function SignInPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn, isConfigured } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) { setError('Please fill in all fields'); return }
    setLoading(true)
    setError('')
    if (!isConfigured) {
      // Dev mode: allow any login
      setTimeout(() => { navigate('/dashboard') }, 800)
      return
    }
    const { error: signInError } = await signIn(email, password)
    setLoading(false)
    if (signInError) { setError(signInError); return }
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-deep-green flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80"
          alt="Luxury home"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-green/80 to-deep-green/40" />
        <div className="relative z-10 p-16 flex flex-col justify-between">
          <Link to="/" className="text-2xl font-bold text-champagne tracking-widest">AASHRAY</Link>
          <div>
            <h2 className="text-4xl font-bold text-ivory mb-4">Welcome back to your design journey</h2>
            <p className="text-ivory/60 text-lg">Your dream home is just a few clicks away.</p>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden mb-10">
            <Link to="/" className="text-2xl font-bold text-champagne tracking-widest">AASHRAY</Link>
          </div>

          <h1 className="text-3xl font-bold text-ivory mb-2">Sign In</h1>
          <p className="text-ivory/60 mb-8">
            Don't have an account?{' '}
            <Link to="/signup" className="text-champagne hover:text-champagne/80 font-medium">Create one</Link>
          </p>

          {!isConfigured && (
            <div className="mb-6 p-4 bg-champagne/10 border border-champagne/20 rounded-xl">
              <p className="text-champagne text-xs uppercase tracking-[0.16em] font-semibold mb-1">Local Preview Mode</p>
              <p className="text-ivory/60 text-xs">Supabase not configured. Enter any email and password to open the studio.</p>
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex gap-3">
              <AlertCircle size={16} className="text-red-400 shrink-0 mt-0.5" />
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-sm text-ivory/60 block mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory/40" size={16} />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-white/5 border border-champagne/10 focus:border-champagne/40 rounded-xl pl-11 pr-4 py-3.5 text-ivory placeholder-ivory/30 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="text-sm text-ivory/60 block mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory/40" size={16} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Your password"
                  className="w-full bg-white/5 border border-champagne/10 focus:border-champagne/40 rounded-xl pl-11 pr-12 py-3.5 text-ivory placeholder-ivory/30 focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-ivory/40 hover:text-ivory/70"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-sm text-champagne hover:text-champagne/80">
                Forgot password?
              </Link>
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
              className="w-full flex items-center justify-center gap-3 bg-champagne text-deep-green font-semibold py-4 rounded-xl hover:bg-champagne/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-deep-green/30 border-t-deep-green rounded-full animate-spin" />
              ) : (
                <>Sign In <ArrowRight size={18} /></>
              )}
            </motion.button>
          </form>

          <p className="text-center text-xs text-ivory/30 mt-8">
            By signing in, you agree to our{' '}
            <span className="text-champagne/60">Terms of Service</span> and{' '}
            <span className="text-champagne/60">Privacy Policy</span>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
