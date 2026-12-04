import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { Sofa, Sparkles, Palette, ChevronRight } from 'lucide-react'
import { savedDesignService } from '../../services/savedDesignService'

const ROOM_TYPES = ['Living Room', 'Bedroom', 'Kitchen', 'Bathroom', 'Dining Room', 'Home Office']
const STYLES = ['Modern', 'Minimalist', 'Luxury', 'Scandinavian', 'Japandi', 'Industrial', 'Bohemian', 'Traditional']
const WALL_COLORS = [
  { name: 'Ivory White', hex: '#F8F6EF' },
  { name: 'Forest Green', hex: '#173D32' },
  { name: 'Warm Beige', hex: '#E8DDD0' },
  { name: 'Slate Blue', hex: '#4A6980' },
  { name: 'Terracotta', hex: '#C46E44' },
  { name: 'Charcoal', hex: '#3A3F3C' },
  { name: 'Soft Sage', hex: '#8FAF8A' },
  { name: 'Warm Sand', hex: '#D4B896' },
]
const FLOORING = ['Engineered Oak', 'Polished Concrete', 'Marble', 'Ceramic Tile', 'Carpet', 'Bamboo', 'Vinyl Plank']
const FURNITURE_PREFS = ['Minimalist', 'Statement Pieces', 'Multifunctional', 'Vintage', 'Handcrafted', 'Modular']

const ROOM_IMAGES: Record<string, string> = {
  'Living Room': 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
  'Bedroom': 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80',
  'Kitchen': 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
  'Bathroom': 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80',
  'Dining Room': 'https://images.unsplash.com/photo-1617098474202-0d0d7f60c434?w=800&q=80',
  'Home Office': 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80',
}

export default function InteriorStudio() {
  const [selectedRoom, setSelectedRoom] = useState('Living Room')
  const [selectedStyle, setSelectedStyle] = useState('Modern')
  const [selectedColor, setSelectedColor] = useState(WALL_COLORS[0])
  const [selectedFlooring, setSelectedFlooring] = useState(FLOORING[0])
  const [selectedFurniture, setSelectedFurniture] = useState<string[]>([])
  const [showResult, setShowResult] = useState(false)

  const toggleFurniture = (pref: string) =>
    setSelectedFurniture(prev => prev.includes(pref) ? prev.filter(p => p !== pref) : [...prev, pref])

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-ivory flex items-center gap-3">
          <Sofa className="text-champagne" size={32} />
          Interior Design Studio
        </h1>
        <p className="text-ivory/60 mt-1">Configure your room preferences and get AI design recommendations</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Config Panel */}
        <div className="lg:col-span-1 space-y-6">
          {/* Room Type */}
          <div className="bg-glass border border-champagne/10 rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-ivory/60 uppercase tracking-widest mb-4">Room Type</h3>
            <div className="grid grid-cols-2 gap-2">
              {ROOM_TYPES.map(room => (
                <button
                  key={room}
                  onClick={() => setSelectedRoom(room)}
                  className={`text-sm py-2 px-3 rounded-lg border transition-all text-left ${
                    selectedRoom === room
                      ? 'bg-champagne/15 border-champagne/40 text-champagne'
                      : 'border-champagne/10 text-ivory/60 hover:border-champagne/25 hover:text-ivory'
                  }`}
                >
                  {room}
                </button>
              ))}
            </div>
          </div>

          {/* Style */}
          <div className="bg-glass border border-champagne/10 rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-ivory/60 uppercase tracking-widest mb-4">Design Style</h3>
            <div className="flex flex-wrap gap-2">
              {STYLES.map(style => (
                <button
                  key={style}
                  onClick={() => setSelectedStyle(style)}
                  className={`text-xs py-1.5 px-3 rounded-full border transition-all ${
                    selectedStyle === style
                      ? 'bg-champagne text-deep-green border-champagne font-semibold'
                      : 'border-champagne/15 text-ivory/60 hover:border-champagne/30'
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>

          {/* Wall Color */}
          <div className="bg-glass border border-champagne/10 rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-ivory/60 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Palette size={14} className="text-champagne" /> Wall Color
            </h3>
            <div className="grid grid-cols-4 gap-3">
              {WALL_COLORS.map(color => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color)}
                  title={color.name}
                  className={`aspect-square rounded-xl border-2 transition-all ${
                    selectedColor.name === color.name ? 'border-champagne scale-110' : 'border-transparent hover:border-white/20'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
            <p className="text-xs text-ivory/50 mt-3">{selectedColor.name} · {selectedColor.hex}</p>
          </div>

          {/* Flooring */}
          <div className="bg-glass border border-champagne/10 rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-ivory/60 uppercase tracking-widest mb-4">Flooring</h3>
            <select
              value={selectedFlooring}
              onChange={e => setSelectedFlooring(e.target.value)}
              className="w-full bg-white/5 border border-champagne/10 rounded-xl px-4 py-2.5 text-ivory text-sm focus:outline-none focus:border-champagne/30"
            >
              {FLOORING.map(f => <option key={f} value={f} className="bg-deep-green text-ivory">{f}</option>)}
            </select>
          </div>

          {/* Furniture Preferences */}
          <div className="bg-glass border border-champagne/10 rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-ivory/60 uppercase tracking-widest mb-4">Furniture Preference</h3>
            <div className="flex flex-wrap gap-2">
              {FURNITURE_PREFS.map(pref => (
                <button
                  key={pref}
                  onClick={() => toggleFurniture(pref)}
                  className={`text-xs py-1.5 px-3 rounded-full border transition-all ${
                    selectedFurniture.includes(pref)
                      ? 'bg-champagne/20 border-champagne/40 text-champagne'
                      : 'border-champagne/15 text-ivory/60 hover:border-champagne/30'
                  }`}
                >
                  {pref}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => setShowResult(true)}
            className="w-full flex items-center justify-center gap-2 bg-champagne text-deep-green font-semibold py-3.5 rounded-xl hover:bg-champagne/90 transition-colors"
          >
            <Sparkles size={18} />
            Generate Design
          </button>
        </div>

        {/* Preview Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Room Preview */}
          <div className="relative rounded-2xl overflow-hidden aspect-video">
            <img
              src={ROOM_IMAGES[selectedRoom] || ROOM_IMAGES['Living Room']}
              alt={selectedRoom}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-green/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6">
              <span className="bg-glass text-champagne text-xs px-3 py-1.5 rounded-full border border-champagne/20 font-medium">
                {selectedRoom} · {selectedStyle}
              </span>
            </div>
            {/* Color overlay simulation */}
            <div
              className="absolute top-4 right-4 w-12 h-12 rounded-xl border-2 border-white/30 shadow-lg"
              style={{ backgroundColor: selectedColor.hex }}
              title={`Wall color: ${selectedColor.name}`}
            />
          </div>

          {/* Design Summary */}
          {showResult ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-glass border border-champagne/10 rounded-2xl p-8 space-y-6"
            >
              <h3 className="text-xl font-bold text-ivory flex items-center gap-2">
                <Sparkles size={20} className="text-champagne" />
                Your {selectedStyle} {selectedRoom} Design Plan
              </h3>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Room', value: selectedRoom },
                  { label: 'Style', value: selectedStyle },
                  { label: 'Wall Color', value: selectedColor.name },
                  { label: 'Flooring', value: selectedFlooring },
                ].map(item => (
                  <div key={item.label} className="bg-white/5 rounded-xl p-4">
                    <div className="text-xs text-ivory/40 uppercase tracking-wide mb-1">{item.label}</div>
                    <div className="text-sm font-semibold text-ivory">{item.value}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <h4 className="text-champagne font-semibold text-sm uppercase tracking-wide">AI Design Recommendations</h4>
                <div className="space-y-3 text-sm text-ivory/70 leading-relaxed">
                  <p>✦ For your <strong className="text-ivory">{selectedStyle} {selectedRoom}</strong>, start with <strong className="text-ivory">{selectedColor.name}</strong> as the primary wall color. This creates a {selectedStyle === 'Minimalist' ? 'clean, airy' : selectedStyle === 'Luxury' ? 'rich, sophisticated' : 'balanced and welcoming'} foundation.</p>
                  <p>✦ <strong className="text-ivory">{selectedFlooring} flooring</strong> pairs beautifully with this style. Opt for {selectedFlooring.includes('Oak') ? 'wide-plank boards in a natural matt finish' : 'a consistent material throughout for visual continuity'}.</p>
                  <p>✦ Lighting: Layer with warm recessed LEDs (2700K), a statement pendant fixture, and table or floor lamps to create depth and ambiance.</p>
                  {selectedFurniture.length > 0 && <p>✦ Furniture direction: {selectedFurniture.join(', ')} pieces will anchor the space with intention and coherence.</p>}
                  <p>✦ Material story: Introduce 2–3 natural textures (linen, wood grain, stone or ceramic) to prevent the space from feeling flat or sterile.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowResult(false)}
                  className="flex-1 py-2.5 border border-champagne/20 text-ivory/70 rounded-xl hover:bg-white/5 text-sm transition-colors cursor-pointer"
                >
                  Adjust Preferences
                </button>
                <button
                  type="button"
                  onClick={() => {
                    savedDesignService.save({
                      title: `${selectedStyle} ${selectedRoom}`,
                      category: 'interior',
                      style: selectedStyle,
                      imageUrl: ROOM_IMAGES[selectedRoom] || ROOM_IMAGES['Living Room'],
                      description: `${selectedColor.name} walls with ${selectedFlooring} flooring.`,
                    })
                    toast.success('Interior design saved to Saved Designs!')
                  }}
                  className="flex-1 py-2.5 bg-champagne text-deep-green rounded-xl font-semibold text-sm hover:bg-champagne/90 transition-colors cursor-pointer"
                >
                  Save Design
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="bg-glass border border-champagne/10 rounded-2xl p-10 text-center">
              <ChevronRight size={32} className="text-champagne/30 mx-auto mb-4 rotate-90" />
              <p className="text-ivory/50">Configure your preferences on the left, then click <strong className="text-champagne">Generate Design</strong> to see your personalized interior plan.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
