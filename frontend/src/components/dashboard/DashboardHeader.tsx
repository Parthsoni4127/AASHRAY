import { Menu, Bell, Search, User, LogOut, ChevronDown, Sun, Moon } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Props {
  onMobileMenuClick: () => void
}

export default function DashboardHeader({ onMobileMenuClick }: Props) {
  const { user, signOut, isConfigured } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const [dropdownOpen, setDropdownOpen] = useState(false)

  return (
    <header className="bg-glass-dark border-b border-champagne/10 px-4 lg:px-8 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button onClick={onMobileMenuClick} className="lg:hidden text-ivory/60 hover:text-ivory">
          <Menu size={22} />
        </button>
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-ivory/40" size={16} />
          <input
            type="text"
            placeholder="Search projects, designs..."
            className="bg-white/5 border border-champagne/10 rounded-lg pl-10 pr-4 py-2 text-sm text-ivory placeholder-ivory/40 focus:outline-none focus:border-champagne/30 w-64"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-champagne/15 text-ivory/75 hover:text-champagne transition-colors cursor-pointer"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        <button className="text-ivory/60 hover:text-ivory relative">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-champagne rounded-full" />
        </button>

        {!isConfigured && (
          <span className="text-xs bg-champagne/20 text-champagne px-3 py-1 rounded-full border border-champagne/20">
            Dev Mode
          </span>
        )}

        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-champagne/10 rounded-lg px-3 py-2 transition-colors"
          >
            <div className="w-7 h-7 rounded-full bg-champagne/20 flex items-center justify-center">
              <User size={14} className="text-champagne" />
            </div>
            <span className="text-sm text-ivory hidden sm:block">
              {user?.full_name || user?.email?.split('@')[0] || 'Guest User'}
            </span>
            <ChevronDown size={14} className="text-ivory/40" />
          </button>

          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                className="absolute right-0 top-full mt-2 w-48 bg-glass-dark border border-champagne/15 rounded-xl shadow-2xl z-50"
              >
                <Link to="/dashboard/settings" className="flex items-center gap-3 px-4 py-3 text-sm text-ivory/80 hover:text-ivory hover:bg-white/5 rounded-t-xl transition-colors">
                  <User size={14} /> Profile & Settings
                </Link>
                <button
                  onClick={() => { signOut(); setDropdownOpen(false); }}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 rounded-b-xl transition-colors"
                >
                  <LogOut size={14} /> Sign Out
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}
