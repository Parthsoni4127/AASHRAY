import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Plus, Wand2, FolderOpen, Bookmark, TrendingUp, ArrowRight, Box } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { projectService } from '../../services/projectService'
import { savedDesignService } from '../../services/savedDesignService'
import { Suspense, lazy, useState } from 'react'

const ThreeDViewer = lazy(() => import('../../components/three/ThreeDViewer'))

const quickActions = [
  { label: 'New AI Design', href: '/dashboard/ai-studio', icon: Wand2, desc: 'Transform your space with AI' },
  { label: 'Interior Design', href: '/dashboard/interior', icon: '🛋️', desc: 'Redesign any room' },
  { label: 'Exterior Design', href: '/dashboard/exterior', icon: '🏠', desc: 'Transform your home exterior' },
  { label: 'Vastu Check', href: '/dashboard/vastu', icon: '🧭', desc: 'Get Vastu guidance' },
  { label: 'Garden Design', href: '/dashboard/garden', icon: '🌿', desc: 'Design your outdoor space' },
  { label: 'AI Architect', href: '/dashboard/ai-architect', icon: '🤖', desc: 'Chat with AI expert' },
]

export default function DashboardOverview() {
  const { user, isConfigured } = useAuth()
  const [counts] = useState(() => {
    const projectCount = projectService.list().length
    const savedCount = savedDesignService.list().length
    return { projectCount, savedCount }
  })
  const stats = [
    { label: 'Total Projects', value: String(counts.projectCount), icon: FolderOpen, color: 'text-champagne' },
    { label: 'AI Designs', value: String(counts.projectCount + counts.savedCount), icon: Wand2, color: 'text-blue-400' },
    { label: 'Saved Designs', value: String(counts.savedCount), icon: Bookmark, color: 'text-emerald-400' },
    { label: 'This Month', value: String(counts.projectCount + counts.savedCount), icon: TrendingUp, color: 'text-purple-400' },
  ]
  const name = user?.full_name?.split(' ')[0] || (isConfigured ? 'User' : 'Guest')

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Welcome */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-ivory">
          Welcome back, <span className="text-gradient">{name}</span> 👋
        </h1>
        <p className="text-ivory/60 mt-2">Your architecture journey continues. What would you like to design today?</p>
        {!isConfigured && (
          <div className="mt-4 p-4 bg-champagne/10 border border-champagne/20 rounded-xl">
            <p className="text-champagne text-sm font-medium">🔧 Development Mode</p>
            <p className="text-ivory/60 text-sm mt-1">Supabase not configured. Add your <code className="bg-white/5 px-1 rounded text-champagne/80">VITE_SUPABASE_URL</code> and <code className="bg-white/5 px-1 rounded text-champagne/80">VITE_SUPABASE_ANON_KEY</code> to <code className="bg-white/5 px-1 rounded text-champagne/80">frontend/.env</code> to enable full features.</p>
          </div>
        )}
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-glass border border-champagne/10 rounded-2xl p-6"
          >
            <stat.icon size={20} className={`${stat.color} mb-3`} />
            <div className="text-3xl font-bold text-ivory">{stat.value}</div>
            <div className="text-sm text-ivory/50 mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* 3D Architecture Preview */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-ivory flex items-center gap-2">
            <Box size={20} className="text-champagne" />
            3D Architecture Viewer
          </h2>
          <Link to="/dashboard/viewer" className="text-sm text-champagne hover:text-champagne/80 flex items-center gap-1 transition-colors">
            Open Full Viewer <ArrowRight size={14} />
          </Link>
        </div>
        <Suspense fallback={
          <div className="h-64 bg-glass border border-champagne/10 rounded-2xl flex items-center justify-center">
            <div className="text-center">
              <div className="w-8 h-8 border-2 border-champagne border-t-transparent rounded-full animate-spin mx-auto mb-2" />
              <p className="text-sm text-ivory/60">Loading 3D scene...</p>
            </div>
          </div>
        }>
          <ThreeDViewer compact />
        </Suspense>
      </motion.div>

      {/* Quick Actions */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-ivory">Quick Actions</h2>
          <Link to="/dashboard/projects" className="text-sm text-champagne hover:text-champagne/80 flex items-center gap-1 transition-colors">
            All Projects <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickActions.map((action) => (
            <motion.div key={action.label} whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 400 }}>
              <Link
                to={action.href}
                className="block bg-glass border border-champagne/10 hover:border-champagne/30 rounded-2xl p-6 transition-all duration-300 group"
              >
                <div className="text-3xl mb-3">
                  {typeof action.icon === 'string' ? action.icon : <action.icon size={28} className="text-champagne" />}
                </div>
                <div className="font-semibold text-ivory group-hover:text-champagne transition-colors">{action.label}</div>
                <div className="text-sm text-ivory/50 mt-1">{action.desc}</div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Create First Project CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-forest-green to-deep-green border border-champagne/20 rounded-2xl p-8 text-center"
      >
        <h3 className="text-2xl font-bold text-ivory mb-2">Start Your First Project</h3>
        <p className="text-ivory/60 mb-6">Upload your space, describe your vision, and let AI transform it into your dream home.</p>
        <Link
          to="/dashboard/ai-studio"
          className="inline-flex items-center gap-2 bg-champagne text-deep-green font-semibold px-8 py-3 rounded-full hover:bg-champagne/90 transition-colors"
        >
          <Plus size={18} />
          Create New Project
        </Link>
      </motion.div>
    </div>
  )
}
