import type { Project } from '../types'

const STORAGE_KEY = 'aashray_projects'

function generateId(): string {
  return `proj_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
}

function getAll(): Project[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveAll(projects: Project[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects))
}

export const projectService = {
  list(): Project[] {
    return getAll().sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    )
  },

  get(id: string): Project | null {
    return getAll().find(p => p.id === id) ?? null
  },

  create(data: { title: string; description?: string; property_type?: string }): Project {
    const project: Project = {
      id: generateId(),
      user_id: 'dev-user',
      title: data.title,
      description: data.description ?? '',
      property_type: (data.property_type as Project['property_type']) ?? 'residential',
      status: 'active',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    const all = getAll()
    all.push(project)
    saveAll(all)
    return project
  },

  update(id: string, data: Partial<Pick<Project, 'title' | 'description' | 'status'>>): Project | null {
    const all = getAll()
    const idx = all.findIndex(p => p.id === id)
    if (idx === -1) return null
    all[idx] = { ...all[idx], ...data, updated_at: new Date().toISOString() }
    saveAll(all)
    return all[idx]
  },

  delete(id: string): boolean {
    const all = getAll()
    const filtered = all.filter(p => p.id !== id)
    if (filtered.length === all.length) return false
    saveAll(filtered)
    return true
  },
}
