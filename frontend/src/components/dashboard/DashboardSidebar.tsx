import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LayoutDashboard, FolderOpen, Wand2, Sofa, Building2,
  Compass, Flower2, Bot, Bookmark, Settings, ChevronLeft, ChevronRight, Box
} from 'lucide-react'

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', href: '/dashboard' },
  { icon: FolderOpen, label: 'My Projects', href: '/dashboard/projects' },
  { icon: Wand2, label: 'AI Design Studio', href: '/dashboard/ai-studio' },
  { icon: Sofa, label: 'Interior Design', href: '/dashboard/interior' },
  { icon: Building2, label: 'Exterior Design', href: '/dashboard/exterior' },
  { icon: Compass, label: 'Vastu Assistant', href: '/dashboard/vastu' },
  { icon: Flower2, label: 'Garden Designer', href: '/dashboard/garden' },
  { icon: Bot, label: 'AI Architect', href: '/dashboard/ai-architect' },
  { icon: Box, label: '3D Viewer', href: '/dashboard/viewer' },
  { icon: Bookmark, label: 'Saved Designs', href: '/dashboard/saved' },
  { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
]

interface Props {
  collapsed: boolean
  onToggle: () => void
}

export default function DashboardSidebar({ collapsed, onToggle }: Props) {
  const location = useLocation()

  return (
    <div className="h-full bg-glass-dark flex flex-col border-r border-champagne/10">
      {/* Logo */}
      <div className="p-6 flex items-center justify-between border-b border-champagne/10">
        <Link to="/" className={`font-bold text-champagne tracking-widest font-sans ${collapsed ? 'text-sm' : 'text-xl'}`}>
          {collapsed ? 'A' : 'AASHRAY'}
        </Link>
        <button onClick={onToggle} className="text-ivory/40 hover:text-champagne transition-colors hidden lg:block">
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.href
          const Icon = item.icon
          return (
            <Link key={item.href} to={item.href}>
              <motion.div
                whileHover={{ x: 4 }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                  isActive
                    ? 'bg-champagne/15 text-champagne border border-champagne/20'
                    : 'text-ivory/60 hover:text-ivory hover:bg-white/5'
                }`}
              >
                <Icon size={18} className="shrink-0" />
                {!collapsed && (
                  <span className="text-sm font-medium">{item.label}</span>
                )}
              </motion.div>
            </Link>
          )
        })}
      </nav>

      {/* Bottom */}
      {!collapsed && (
        <div className="p-4 border-t border-champagne/10">
          <Link
            to="/dashboard/viewer"
            className="block bg-white/5 hover:bg-champagne/10 border border-champagne/15 rounded-xl p-3 transition-colors"
          >
            <p className="text-[11px] uppercase tracking-[0.2em] text-champagne font-semibold mb-1">
              Studio Workspace
            </p>
            <p className="text-xs text-ivory/55">
              Open interactive 3D residence &amp; spatial customizer →
            </p>
          </Link>
        </div>
      )}
    </div>
  )
}
