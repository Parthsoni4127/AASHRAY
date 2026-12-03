import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react'
import { supabase, isSupabaseConfigured } from '../../services/supabase'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) { setError('Please enter your email address'); return }
    setLoading(true)
    setError('')
    if (!isSupabaseConfigured || !supabase) {
      setTimeout(() => { setLoading(false); setSent(true) }, 1000)
      return
    }
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    })
    setLoading(false)
    if (resetError) { setError(resetError.message); return }
    setSent(true)
  }

  return (
    <div className="min-h-screen bg-deep-green flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <Link to="/" className="text-2xl font-bold text-champagne tracking-widest block mb-16">AASHRAY</Link>

        {sent ? (
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-emerald-500/15 flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={36} className="text-emerald-400" />
            </div>
            <h1 className="text-3xl font-bold text-ivory mb-3">Check Your Email</h1>
            <p className="text-ivory/60 mb-8">
              We've sent a password reset link to <strong className="text-champagne">{email}</strong>.
              Check your inbox and follow the instructions.
            </p>
            {!isSupabaseConfigured && (
              <p className="text-champagne/70 text-sm mb-6">(Dev mode: no actual email sent)</p>
            )}
            <Link to="/signin" className="inline-flex items-center gap-2 text-champagne hover:text-champagne/80 font-medium">
              <ArrowLeft size={16} /> Back to Sign In
            </Link>
          </div>
        ) : (
          <>
            <h1 className="text-3xl font-bold text-ivory mb-2">Reset Password</h1>
            <p className="text-ivory/60 mb-8">
              Enter your email and we'll send you a link to reset your password.
            </p>

            {error && (
              <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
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

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
                className="w-full flex items-center justify-center gap-3 bg-champagne text-deep-green font-semibold py-4 rounded-xl hover:bg-champagne/90 transition-colors disabled:opacity-50"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-deep-green/30 border-t-deep-green rounded-full animate-spin" />
                ) : (
                  <>Send Reset Link <ArrowRight size={18} /></>
                )}
              </motion.button>
            </form>

            <div className="mt-6 text-center">
              <Link to="/signin" className="inline-flex items-center gap-2 text-sm text-ivory/50 hover:text-ivory transition-colors">
                <ArrowLeft size={14} /> Back to Sign In
              </Link>
            </div>
          </>
        )}
      </motion.div>
    </div>
  )
}
