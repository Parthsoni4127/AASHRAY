import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bookmark, Trash2, ExternalLink, Search, Wand2, Sofa, Building2, Flower2, Compass, Filter } from 'lucide-react'
import { Link } from 'react-router-dom'

interface SavedDesign {
  id: string
  title: string
  category: 'interior' | 'exterior' | 'garden' | 'vastu' | 'ai-studio'
  style: string
  savedAt: string
  imageUrl: string
  description: string
}

const CATEGORY_META = {
  'interior': { label: 'Interior', icon: Sofa, color: 'text-blue-400', bg: 'bg-blue-400/10' },
  'exterior': { label: 'Exterior', icon: Building2, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
  'garden': { label: 'Garden', icon: Flower2, color: 'text-green-400', bg: 'bg-green-400/10' },
  'vastu': { label: 'Vastu', icon: Compass, color: 'text-purple-400', bg: 'bg-purple-400/10' },
  'ai-studio': { label: 'AI Studio', icon: Wand2, color: 'text-champagne', bg: 'bg-champagne/10' },
}

const SAMPLE_DESIGNS: SavedDesign[] = [
  {
    id: '1',
    title: 'Japandi Living Room',
    category: 'interior',
    style: 'Japandi',
    savedAt: '2024-01-15',
    imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80',
    description: 'Minimalist living space with warm wood tones and neutral palette.'
  },
  {
    id: '2',
    title: 'Modern Villa Facade',
    category: 'exterior',
    style: 'Contemporary',
    savedAt: '2024-01-20',
    imageUrl: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=400&q=80',
    description: 'Clean lines exterior with floor-to-ceiling windows and lush greenery.'
  },
  {
    id: '3',
    title: 'Tropical Balcony Garden',
    category: 'garden',
    style: 'Tropical',
    savedAt: '2024-01-22',
    imageUrl: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80',
    description: 'Vibrant tropical plants with rattan furniture and string lighting.'
  },
]

const STORAGE_KEY = 'aashray_saved_designs'

export default function SavedDesigns() {
  const [designs, setDesigns] = useState<SavedDesign[]>([])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<string>('all')
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        setDesigns(JSON.parse(stored))
      } catch {
        setDesigns(SAMPLE_DESIGNS)
      }
    } else {
      // Seed with sample data for demo
      setDesigns(SAMPLE_DESIGNS)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_DESIGNS))
    }
    setLoaded(true)
  }, [])

  const handleDelete = (id: string) => {
    const updated = designs.filter(d => d.id !== id)
    setDesigns(updated)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    setDeleteConfirm(null)
  }

  const filtered = designs.filter(d => {
    const matchSearch = d.title.toLowerCase().includes(search.toLowerCase()) ||
      d.style.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'all' || d.category === filter
    return matchSearch && matchFilter
  })

  if (!loaded) return null

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-ivory">Saved Designs</h1>
        <p className="text-ivory/60 mt-1">Your curated collection of favorite designs</p>
      </motion.div>

      {designs.length > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory/40" />
            <input
              type="text"
              placeholder="Search designs..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-glass border border-champagne/10 rounded-xl pl-10 pr-4 py-2.5 text-ivory placeholder:text-ivory/30 focus:outline-none focus:border-champagne/30"
            />
          </div>
          {/* Filter */}
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-ivory/40 shrink-0" />
            <select
              value={filter}
              onChange={e => setFilter(e.target.value)}
              className="bg-glass border border-champagne/10 rounded-xl px-4 py-2.5 text-ivory focus:outline-none focus:border-champagne/30 cursor-pointer"
            >
              <option value="all">All Categories</option>
              {Object.entries(CATEGORY_META).map(([key, { label }]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>
        </motion.div>
      )}

      {/* Designs Grid */}
      {filtered.length === 0 && designs.length === 0 ? (
        <div className="text-center py-24">
          <Bookmark size={56} className="text-ivory/20 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-ivory/60 mb-2">No Saved Designs Yet</h3>
          <p className="text-ivory/40 max-w-sm mx-auto mb-6">Generate AI designs from the studio and save your favorites here for future reference.</p>
          <Link
            to="/dashboard/ai-studio"
            className="inline-flex items-center gap-2 bg-champagne text-deep-green font-semibold px-6 py-3 rounded-full hover:bg-champagne/90 transition-colors"
          >
            <Wand2 size={16} />
            Go to AI Studio
          </Link>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16">
          <Search size={40} className="text-ivory/20 mx-auto mb-3" />
          <p className="text-ivory/50">No designs match your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((design, i) => {
              const meta = CATEGORY_META[design.category]
              const Icon = meta.icon
              return (
                <motion.div
                  key={design.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-glass border border-champagne/10 rounded-2xl overflow-hidden group hover:border-champagne/20 transition-all duration-300"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={design.imageUrl}
                      alt={design.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep-green/60 to-transparent" />
                    <div className={`absolute top-3 left-3 flex items-center gap-1.5 ${meta.bg} ${meta.color} text-xs px-2.5 py-1 rounded-full border border-current/20`}>
                      <Icon size={11} />
                      {meta.label}
                    </div>
                    <button
                      onClick={() => setDeleteConfirm(design.id)}
                      className="absolute top-3 right-3 p-2 bg-black/40 backdrop-blur-sm rounded-lg text-ivory/60 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold text-ivory leading-tight">{design.title}</h3>
                      <ExternalLink size={14} className="text-ivory/30 group-hover:text-champagne transition-colors shrink-0 mt-0.5" />
                    </div>
                    <p className="text-xs text-ivory/50 mt-1">{design.style} · Saved {new Date(design.savedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                    <p className="text-sm text-ivory/60 mt-2 line-clamp-2">{design.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setDeleteConfirm(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="bg-deep-green border border-champagne/20 rounded-2xl p-6 max-w-sm w-full"
            >
              <Trash2 size={28} className="text-red-400 mb-4" />
              <h3 className="text-ivory font-semibold text-lg mb-2">Remove Design?</h3>
              <p className="text-ivory/60 text-sm mb-6">This will remove it from your saved collection. This action cannot be undone.</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 border border-champagne/20 text-ivory/70 py-2.5 rounded-xl hover:border-champagne/40 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(deleteConfirm)}
                  className="flex-1 bg-red-500/20 border border-red-500/40 text-red-400 py-2.5 rounded-xl hover:bg-red-500/30 transition-colors"
                >
                  Remove
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
