import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, AlertCircle, CheckCircle } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

function PasswordStrength({ password }: { password: string }) {
  const checks = [
    { label: 'At least 8 characters', valid: password.length >= 8 },
    { label: 'Contains uppercase', valid: /[A-Z]/.test(password) },
    { label: 'Contains number', valid: /[0-9]/.test(password) },
  ]
  const strength = checks.filter(c => c.valid).length
  const colors = ['bg-red-500', 'bg-yellow-500', 'bg-emerald-500']

  if (!password) return null

  return (
    <div className="mt-2 space-y-2">
      <div className="flex gap-1">
        {[0, 1, 2].map(i => (
          <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${i < strength ? colors[strength - 1] : 'bg-white/10'}`} />
        ))}
      </div>
      <div className="space-y-1">
        {checks.map(c => (
          <div key={c.label} className="flex items-center gap-2 text-xs">
            <CheckCircle size={12} className={c.valid ? 'text-emerald-400' : 'text-ivory/20'} />
            <span className={c.valid ? 'text-ivory/60' : 'text-ivory/30'}>{c.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function SignUpPage() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signUp, isConfigured } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!fullName || !email || !password) { setError('Please fill in all fields'); return }
    if (password.length < 8) { setError('Password must be at least 8 characters'); return }
    setLoading(true)
    setError('')
    if (!isConfigured) {
      setTimeout(() => { navigate('/dashboard') }, 800)
      return
    }
    const { error: signUpError } = await signUp(email, password, fullName)
    setLoading(false)
    if (signUpError) { setError(signUpError); return }
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-deep-green flex">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80"
          alt="Interior design"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-green/80 to-deep-green/40" />
        <div className="relative z-10 p-16 flex flex-col justify-between">
          <Link to="/" className="text-2xl font-bold text-champagne tracking-widest">AASHRAY</Link>
          <div>
            <h2 className="text-4xl font-bold text-ivory mb-4">Begin your architectural journey today</h2>
            <p className="text-ivory/60 text-lg">Join thousands of homeowners designing their dream spaces.</p>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 lg:p-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden mb-10">
            <Link to="/" className="text-2xl font-bold text-champagne tracking-widest">AASHRAY</Link>
          </div>

          <h1 className="text-3xl font-bold text-ivory mb-2">Create Account</h1>
          <p className="text-ivory/60 mb-8">
            Already have an account?{' '}
            <Link to="/signin" className="text-champagne hover:text-champagne/80 font-medium">Sign in</Link>
          </p>

          {!isConfigured && (
            <div className="mb-6 p-4 bg-champagne/10 border border-champagne/20 rounded-xl">
              <p className="text-champagne text-xs uppercase tracking-[0.16em] font-semibold mb-1">Local Preview Mode</p>
              <p className="text-ivory/60 text-xs">Supabase not configured. Enter any details to explore the studio workspace.</p>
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
              <label className="text-sm text-ivory/60 block mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory/40" size={16} />
                <input
                  type="text"
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full bg-white/5 border border-champagne/10 focus:border-champagne/40 rounded-xl pl-11 pr-4 py-3.5 text-ivory placeholder-ivory/30 focus:outline-none transition-colors"
                />
              </div>
            </div>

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
                  placeholder="Create a strong password"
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
              <PasswordStrength password={password} />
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
                <>Create Account <ArrowRight size={18} /></>
              )}
            </motion.button>
          </form>

          <p className="text-center text-xs text-ivory/30 mt-8">
            By signing up, you agree to our{' '}
            <span className="text-champagne/60">Terms of Service</span> and{' '}
            <span className="text-champagne/60">Privacy Policy</span>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
