import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Plus,
  Wand2,
  FolderOpen,
  Bookmark,
  TrendingUp,
  ArrowRight,
  Box,
  Sofa,
  Building2,
  Compass,
  Flower2,
  Bot,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { projectService } from '../../services/projectService'
import { savedDesignService } from '../../services/savedDesignService'
import { Suspense, lazy, useState } from 'react'

const ThreeDViewer = lazy(() => import('../../components/three/ThreeDViewer'))

const quickActions = [
  { label: 'AI Design Studio', href: '/dashboard/ai-studio', icon: Wand2, desc: 'Analyze space photos & generate 3D concepts' },
  { label: 'Interior Studio', href: '/dashboard/interior', icon: Sofa, desc: 'Configure materials, walls & flooring' },
  { label: 'Exterior Architecture', href: '/dashboard/exterior', icon: Building2, desc: 'Explore facade materials & rooflines' },
  { label: 'Vastu Guidance', href: '/dashboard/vastu', icon: Compass, desc: 'Directional orientation & room placement' },
  { label: 'Garden & Balcony', href: '/dashboard/garden', icon: Flower2, desc: 'Planting, lighting & outdoor seating' },
  { label: 'AI Architect', href: '/dashboard/ai-architect', icon: Bot, desc: 'Voice & multilingual spatial consultation' },
]

export default function DashboardOverview() {
  const { user, isConfigured } = useAuth()
  const [counts] = useState(() => {
    const projectCount = projectService.list().length
    const savedCount = savedDesignService.list().length
    return { projectCount, savedCount }
  })
  const stats = [
    { label: 'Active Projects', value: String(counts.projectCount), icon: FolderOpen },
    { label: 'Design Studies', value: String(counts.projectCount + counts.savedCount), icon: Wand2 },
    { label: 'Saved Concepts', value: String(counts.savedCount), icon: Bookmark },
    { label: 'Studio Modules', value: '8', icon: TrendingUp },
  ]
  const name = user?.full_name?.split(' ')[0] || (isConfigured ? 'User' : 'Guest')

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Welcome */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <span className="text-[11px] uppercase tracking-[0.25em] text-champagne font-semibold block mb-2">
          Studio Workspace
        </span>
        <h1 className="text-3xl font-bold text-ivory">
          Welcome back, <span className="text-gradient">{name}</span>
        </h1>
        <p className="text-ivory/60 mt-1.5">
          Continue an active residential study or inspect your space in the 3D walkthrough viewer.
        </p>
        {!isConfigured && (
          <div className="mt-4 p-4 bg-white/5 border border-champagne/20 rounded-xl">
            <p className="text-champagne text-xs uppercase tracking-[0.18em] font-semibold">Local Workspace Mode</p>
            <p className="text-ivory/60 text-sm mt-1">
              Projects and saved designs persist locally. Add <code className="bg-white/5 px-1 rounded text-champagne">VITE_SUPABASE_URL</code> and <code className="bg-white/5 px-1 rounded text-champagne">VITE_SUPABASE_ANON_KEY</code> to <code className="bg-white/5 px-1 rounded text-champagne">frontend/.env</code> for cloud sync.
            </p>
          </div>
        )}
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border border-champagne/15 rounded-2xl overflow-hidden divide-x divide-y lg:divide-y-0 divide-champagne/15 bg-glass">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="p-6"
          >
            <stat.icon size={18} className="text-champagne mb-3" />
            <div className="text-3xl font-bold text-ivory font-display">{stat.value}</div>
            <div className="text-xs uppercase tracking-[0.16em] text-ivory/50 mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* 3D Architecture Preview */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-ivory flex items-center gap-2">
            <Box size={20} className="text-champagne" />
            Interactive 3D Residence
          </h2>
          <Link to="/dashboard/viewer" className="text-sm text-champagne hover:text-champagne/80 flex items-center gap-1 transition-colors">
            Open Full Walkthrough <ArrowRight size={14} />
          </Link>
        </div>
        <Suspense
          fallback={
            <div className="h-64 bg-glass border border-champagne/10 rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <div className="w-8 h-8 border-2 border-champagne border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                <p className="text-sm text-ivory/60">Loading 3D residence...</p>
              </div>
            </div>
          }
        >
          <ThreeDViewer compact />
        </Suspense>
      </motion.div>

      {/* Studio Modules */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-ivory">Design Studios</h2>
          <Link to="/dashboard/projects" className="text-sm text-champagne hover:text-champagne/80 flex items-center gap-1 transition-colors">
            All Projects <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <motion.div key={action.label} whileHover={{ y: -3 }} transition={{ type: 'spring', stiffness: 400 }}>
                <Link
                  to={action.href}
                  className="block bg-glass border border-champagne/10 hover:border-champagne/30 rounded-2xl p-6 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-champagne/15 flex items-center justify-center mb-4">
                    <Icon size={20} className="text-champagne" />
                  </div>
                  <div className="font-semibold text-ivory group-hover:text-champagne transition-colors">{action.label}</div>
                  <div className="text-sm text-ivory/55 mt-1">{action.desc}</div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Start Study CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="bg-glass border border-champagne/20 rounded-2xl p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
      >
        <div>
          <h3 className="text-xl font-bold text-ivory mb-1">Begin a New Spatial Study</h3>
          <p className="text-ivory/60 text-sm">Upload room photography and configure a tailored 3D layout &amp; material brief.</p>
        </div>
        <Link
          to="/dashboard/ai-studio"
          className="inline-flex items-center justify-center gap-2 bg-champagne text-deep-green font-semibold px-7 py-3 rounded-full hover:bg-champagne/90 transition-colors shrink-0"
        >
          <Plus size={18} />
          New Study
        </Link>
      </motion.div>
    </div>
  )
}
