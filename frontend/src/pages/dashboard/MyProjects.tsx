import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Search, FolderOpen, Trash2, Edit2, Calendar, X, Check } from 'lucide-react'
import { projectService } from '../../services/projectService'
import type { Project } from '../../types'

const statusColors: Record<string, string> = {
  draft: 'bg-ivory/10 text-ivory/60',
  active: 'bg-blue-500/20 text-blue-300',
  processing: 'bg-amber-500/20 text-amber-300',
  completed: 'bg-emerald-500/20 text-emerald-300',
}

const PROPERTY_TYPES = ['residential', 'apartment', 'villa', 'bungalow', 'commercial', 'studio']

export default function MyProjects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [search, setSearch] = useState('')
  const [showCreate, setShowCreate] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState({ title: '', description: '', property_type: 'residential' })
  const [editTitle, setEditTitle] = useState('')

  const load = useCallback(() => {
    setProjects(projectService.list())
  }, [])

  useEffect(() => { load() }, [load])

  const filtered = projects.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    (p.description || '').toLowerCase().includes(search.toLowerCase())
  )

  const handleCreate = () => {
    if (!form.title.trim()) return
    projectService.create(form)
    setForm({ title: '', description: '', property_type: 'residential' })
    setShowCreate(false)
    load()
  }

  const handleDelete = (id: string) => {
    projectService.delete(id)
    setDeleteConfirm(null)
    load()
  }

  const handleEditSave = (id: string) => {
    if (!editTitle.trim()) return
    projectService.update(id, { title: editTitle })
    setEditingId(null)
    load()
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-ivory">My Projects</h1>
          <p className="text-ivory/60 mt-1">
            {projects.length} project{projects.length !== 1 ? 's' : ''}
            {projects.length === 0 && ' — create your first one below'}
          </p>
        </div>
        <button
          onClick={() => setShowCreate(true)}
          className="flex items-center gap-2 bg-champagne text-deep-green font-semibold px-6 py-3 rounded-full hover:bg-champagne/90 transition-colors shrink-0"
        >
          <Plus size={18} /> New Project
        </button>
      </motion.div>

      {/* Search */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory/40" size={18} />
        <input
          type="text"
          placeholder="Search projects..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full bg-glass border border-champagne/10 rounded-xl pl-12 pr-4 py-3 text-ivory placeholder-ivory/40 focus:outline-none focus:border-champagne/30"
        />
        {search && (
          <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-ivory/40 hover:text-ivory">
            <X size={16} />
          </button>
        )}
      </motion.div>

      {/* Create Form */}
      <AnimatePresence>
        {showCreate && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            className="bg-glass-dark border border-champagne/20 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-semibold text-ivory">Create New Project</h3>
              <button onClick={() => setShowCreate(false)} className="text-ivory/40 hover:text-ivory">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Project title *"
                value={form.title}
                onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                onKeyDown={e => e.key === 'Enter' && handleCreate()}
                className="w-full bg-white/5 border border-champagne/10 rounded-xl px-4 py-3 text-ivory placeholder-ivory/40 focus:outline-none focus:border-champagne/30"
                autoFocus
              />
              <textarea
                placeholder="Describe your project vision..."
                value={form.description}
                onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                rows={3}
                className="w-full bg-white/5 border border-champagne/10 rounded-xl px-4 py-3 text-ivory placeholder-ivory/40 focus:outline-none focus:border-champagne/30 resize-none"
              />
              <select
                value={form.property_type}
                onChange={e => setForm(f => ({ ...f, property_type: e.target.value }))}
                className="w-full bg-white/5 border border-champagne/10 rounded-xl px-4 py-3 text-ivory focus:outline-none focus:border-champagne/30 cursor-pointer capitalize"
              >
                {PROPERTY_TYPES.map(t => (
                  <option key={t} value={t} className="bg-deep-green capitalize">{t}</option>
                ))}
              </select>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowCreate(false)}
                  className="flex-1 py-2.5 border border-champagne/20 text-ivory/70 rounded-xl hover:bg-white/5 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreate}
                  disabled={!form.title.trim()}
                  className="flex-1 py-2.5 bg-champagne text-deep-green font-semibold rounded-xl hover:bg-champagne/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Create Project
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Projects Grid */}
      {filtered.length === 0 && !showCreate ? (
        <div className="text-center py-20">
          <FolderOpen size={48} className="text-ivory/20 mx-auto mb-4" />
          {projects.length === 0 ? (
            <>
              <h3 className="text-xl font-semibold text-ivory/50 mb-2">No Projects Yet</h3>
              <p className="text-ivory/40 max-w-sm mx-auto">Create your first design project to start your architecture journey.</p>
            </>
          ) : (
            <p className="text-ivory/40">No projects match your search.</p>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="bg-glass border border-champagne/10 hover:border-champagne/25 rounded-2xl p-6 transition-all duration-300 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className={`text-xs px-3 py-1 rounded-full font-medium capitalize ${statusColors[project.status] ?? statusColors.draft}`}>
                    {project.status}
                  </span>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => { setEditingId(project.id); setEditTitle(project.title) }}
                      className="p-1.5 hover:bg-white/10 rounded-lg text-ivory/40 hover:text-ivory transition-colors"
                      title="Edit title"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(project.id)}
                      className="p-1.5 hover:bg-red-500/10 rounded-lg text-ivory/40 hover:text-red-400 transition-colors"
                      title="Delete project"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                {/* Inline Edit Title */}
                {editingId === project.id ? (
                  <div className="flex gap-2 mb-2">
                    <input
                      autoFocus
                      value={editTitle}
                      onChange={e => setEditTitle(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') handleEditSave(project.id); if (e.key === 'Escape') setEditingId(null) }}
                      className="flex-1 bg-white/5 border border-champagne/30 rounded-lg px-3 py-1.5 text-ivory text-sm focus:outline-none"
                    />
                    <button onClick={() => handleEditSave(project.id)} className="p-1.5 bg-champagne/20 text-champagne rounded-lg hover:bg-champagne/30">
                      <Check size={14} />
                    </button>
                    <button onClick={() => setEditingId(null)} className="p-1.5 bg-white/5 text-ivory/40 rounded-lg hover:bg-white/10">
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <h3 className="font-semibold text-ivory mb-2 group-hover:text-champagne transition-colors line-clamp-1">
                    {project.title}
                  </h3>
                )}

                <p className="text-sm text-ivory/50 mb-4 line-clamp-2 min-h-[2.5rem]">
                  {project.description || <span className="italic">No description</span>}
                </p>
                <div className="flex items-center justify-between text-xs text-ivory/40">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={12} />
                    {new Date(project.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </div>
                  <span className="capitalize bg-white/5 px-2 py-0.5 rounded">{project.property_type}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Delete Confirmation */}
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
              <h3 className="text-ivory font-semibold text-lg mb-2">Delete Project?</h3>
              <p className="text-ivory/60 text-sm mb-6">
                "{projects.find(p => p.id === deleteConfirm)?.title}" will be permanently deleted.
              </p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteConfirm(null)} className="flex-1 border border-champagne/20 text-ivory/70 py-2.5 rounded-xl hover:border-champagne/40 transition-colors">
                  Cancel
                </button>
                <button onClick={() => handleDelete(deleteConfirm)} className="flex-1 bg-red-500/20 border border-red-500/40 text-red-400 py-2.5 rounded-xl hover:bg-red-500/30 transition-colors">
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
