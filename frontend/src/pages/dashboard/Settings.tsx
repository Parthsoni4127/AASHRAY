import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Shield, Save, Bell, Palette, LogOut, Check, Sun, Moon } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useTheme, type AppTheme } from '../../context/ThemeContext'

const THEMES: { id: AppTheme; label: string; desc: string; swatch: string }[] = [
  { id: 'dark', label: 'Dark Mode', desc: 'Deep Forest Green & Gold', swatch: '#173D32' },
  { id: 'light', label: 'Light Mode', desc: 'Warm Architectural Ivory', swatch: '#F8F6EF' },
]

export default function Settings() {
  const { user, isConfigured, signOut } = useAuth()
  const { theme: activeTheme, setTheme } = useTheme()
  const [fullName, setFullName] = useState(user?.full_name || '')
  const [saved, setSaved] = useState(false)
  const [fallbackSince] = useState(() =>
    new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
  )
  const [notifications, setNotifications] = useState({
    designUpdates: true,
    weeklyInsights: false,
    newFeatures: true,
  })

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-ivory">Settings</h1>
        <p className="text-ivory/60 mt-1">Manage your account and preferences</p>
      </motion.div>

      {/* Profile Section */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="bg-glass border border-champagne/10 rounded-2xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-ivory flex items-center gap-2">
          <User size={18} className="text-champagne" /> Profile
        </h2>

        {/* Avatar placeholder */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-forest-green to-champagne/60 flex items-center justify-center text-2xl font-bold text-white">
            {(fullName || user?.email || 'G')[0].toUpperCase()}
          </div>
          <div>
            <p className="text-ivory font-medium">{fullName || 'Guest User'}</p>
            <p className="text-ivory/50 text-sm">{user?.email || 'guest@aashray.dev'}</p>
          </div>
        </div>

        <div>
          <label className="text-sm text-ivory/60 block mb-2">Full Name</label>
          <input
            type="text"
            value={fullName}
            onChange={e => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full bg-white/5 border border-champagne/10 rounded-xl px-4 py-3 text-ivory placeholder-ivory/30 focus:outline-none focus:border-champagne/30 transition-colors"
          />
        </div>
        <div>
          <label className="text-sm text-ivory/60 block mb-2">Email Address</label>
          <input
            type="email"
            value={user?.email || 'guest@example.com'}
            disabled
            className="w-full bg-white/5 border border-champagne/10 rounded-xl px-4 py-3 text-ivory/50 cursor-not-allowed"
          />
          <p className="text-xs text-ivory/30 mt-1">Email cannot be changed here. Contact support to update.</p>
        </div>

        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-champagne text-deep-green font-semibold px-6 py-2.5 rounded-full hover:bg-champagne/90 transition-all"
        >
          {saved ? <Check size={16} /> : <Save size={16} />}
          {saved ? 'Saved!' : 'Save Changes'}
        </button>
        {!isConfigured && (
          <p className="text-xs text-champagne/70">
            Local Preview Mode — configure Supabase in frontend/.env to sync profile changes to the cloud.
          </p>
        )}
      </motion.div>

      {/* Theme Section */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="bg-glass border border-champagne/10 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-ivory flex items-center gap-2 mb-4">
          <Palette size={18} className="text-champagne" /> Appearance (Dark / Light Mode)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTheme(t.id)}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                activeTheme === t.id
                  ? 'border-champagne bg-champagne/10'
                  : 'border-champagne/10 hover:border-champagne/25 bg-white/5'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 rounded-lg border border-champagne/20" style={{ backgroundColor: t.swatch }} />
                {t.id === 'dark' ? <Moon size={16} className="text-champagne" /> : <Sun size={16} className="text-champagne" />}
              </div>
              <div className="text-sm font-medium text-ivory">{t.label}</div>
              <div className="text-xs text-ivory/50 mt-0.5">{t.desc}</div>
              {activeTheme === t.id && <div className="text-xs text-champagne font-semibold mt-1.5">✓ Active</div>}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Notifications Section */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="bg-glass border border-champagne/10 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-ivory flex items-center gap-2 mb-4">
          <Bell size={18} className="text-champagne" /> Notifications
        </h2>
        <div className="space-y-4">
          {[
            { key: 'designUpdates', label: 'Design Updates', desc: 'Get notified when AI designs are ready' },
            { key: 'weeklyInsights', label: 'Weekly Design Insights', desc: 'Architecture tips and inspirations' },
            { key: 'newFeatures', label: 'New Features', desc: 'Stay updated on new Aashray features' },
          ].map(({ key, label, desc }) => (
            <div key={key} className="flex items-center justify-between py-2 border-b border-champagne/5 last:border-0">
              <div>
                <div className="text-sm text-ivory font-medium">{label}</div>
                <div className="text-xs text-ivory/40">{desc}</div>
              </div>
              <button
                onClick={() => setNotifications(n => ({ ...n, [key]: !n[key as keyof typeof n] }))}
                className={`relative w-11 h-6 rounded-full transition-all duration-300 ${
                  notifications[key as keyof typeof notifications] ? 'bg-champagne' : 'bg-white/10'
                }`}
              >
                <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-300 ${
                  notifications[key as keyof typeof notifications] ? 'translate-x-5' : ''
                }`} />
              </button>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Account Status */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="bg-glass border border-champagne/10 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-ivory flex items-center gap-2 mb-4">
          <Shield size={18} className="text-champagne" /> Account Status
        </h2>
        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b border-champagne/5">
            <span className="text-ivory/60 text-sm">Authentication</span>
            <span className={`text-xs px-3 py-1 rounded-full ${isConfigured ? 'bg-emerald-500/20 text-emerald-300' : 'bg-champagne/20 text-champagne'}`}>
              {isConfigured ? 'Supabase Active' : 'Local Preview'}
            </span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-champagne/5">
            <span className="text-ivory/60 text-sm">Account Type</span>
            <span className="text-sm text-ivory">Studio Access</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-champagne/5">
            <span className="text-ivory/60 text-sm">3D Engine</span>
            <span className="text-sm text-champagne">Interactive WebGL</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-ivory/60 text-sm">Member Since</span>
            <span className="text-sm text-ivory">
              {user?.created_at
                ? new Date(user.created_at).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
                : fallbackSince}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Sign Out */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        <button
          onClick={signOut}
          className="flex items-center gap-2 text-red-400 hover:text-red-300 border border-red-500/20 hover:border-red-500/40 px-6 py-3 rounded-xl transition-all bg-red-500/5 hover:bg-red-500/10"
        >
          <LogOut size={16} />
          Sign Out
        </button>
      </motion.div>
    </div>
  )
}
