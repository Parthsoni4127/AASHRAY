export interface SavedDesignItem {
  id: string
  title: string
  category: 'interior' | 'exterior' | 'garden' | 'vastu' | 'ai-studio'
  style: string
  savedAt: string
  imageUrl: string
  description: string
}

const STORAGE_KEY = 'aashray_saved_designs'

const INITIAL_DESIGNS: SavedDesignItem[] = [
  {
    id: '1',
    title: 'Japandi Living Room',
    category: 'interior',
    style: 'Japandi',
    savedAt: '2026-11-15',
    imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&q=80',
    description: 'Minimalist living space with warm wood tones and neutral palette.',
  },
  {
    id: '2',
    title: 'Modern Villa Facade',
    category: 'exterior',
    style: 'Contemporary',
    savedAt: '2026-11-20',
    imageUrl: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600&q=80',
    description: 'Clean lines exterior with floor-to-ceiling windows and lush greenery.',
  },
  {
    id: '3',
    title: 'Tropical Balcony Garden',
    category: 'garden',
    style: 'Tropical',
    savedAt: '2026-11-22',
    imageUrl: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&q=80',
    description: 'Vibrant tropical plants with teak seating and warm evening lighting.',
  },
]

export const savedDesignService = {
  list(): SavedDesignItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DESIGNS))
        return INITIAL_DESIGNS
      }
      return JSON.parse(raw)
    } catch {
      return INITIAL_DESIGNS
    }
  },

  save(item: Omit<SavedDesignItem, 'id' | 'savedAt'>): SavedDesignItem {
    const all = this.list()
    const created: SavedDesignItem = {
      ...item,
      id: `design_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      savedAt: new Date().toISOString().split('T')[0],
    }
    const next = [created, ...all]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    return created
  },

  remove(id: string): SavedDesignItem[] {
    const next = this.list().filter((d) => d.id !== id)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    return next
  },
}
