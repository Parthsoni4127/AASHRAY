import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { Building2, Sparkles, ChevronRight } from 'lucide-react'
import { savedDesignService } from '../../services/savedDesignService'

const EXTERIOR_STYLES = ['Modern', 'Contemporary', 'Mediterranean', 'Colonial', 'Minimalist', 'Industrial', 'Traditional', 'Art Deco']
const FACADE_MATERIALS = ['Brick', 'Stone', 'Plaster/Stucco', 'Wood Cladding', 'Glass & Steel', 'Composite Panel', 'Exposed Concrete']
const ROOF_TYPES = ['Flat Roof', 'Sloped/Pitched', 'Butterfly', 'Shed Roof', 'Hip Roof', 'Mansard']
const EXTERIOR_COLORS = [
  { name: 'Forest White', hex: '#F5F4EE' },
  { name: 'Warm Ivory', hex: '#E8DFD0' },
  { name: 'Deep Charcoal', hex: '#2C2F2D' },
  { name: 'Forest Green', hex: '#173D32' },
  { name: 'Warm Sand', hex: '#D2B48C' },
  { name: 'Slate Grey', hex: '#7A8C8A' },
  { name: 'Navy Blue', hex: '#2C3E50' },
  { name: 'Terracotta', hex: '#C46E44' },
]

const SHOWCASE = [
  { title: 'Minimalist Villa', style: 'Modern', img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80' },
  { title: 'Contemporary Home', style: 'Contemporary', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80' },
  { title: 'Mediterranean Estate', style: 'Mediterranean', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80' },
  { title: 'Glass & Steel House', style: 'Industrial', img: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600&q=80' },
]

export default function ExteriorStudio() {
  const [selectedStyle, setSelectedStyle] = useState('Modern')
  const [selectedMaterial, setSelectedMaterial] = useState('Plaster/Stucco')
  const [selectedRoof, setSelectedRoof] = useState('Flat Roof')
  const [selectedColor, setSelectedColor] = useState(EXTERIOR_COLORS[0])
  const [showResult, setShowResult] = useState(false)
  const [activePreview, setActivePreview] = useState(0)

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-ivory flex items-center gap-3">
          <Building2 className="text-champagne" size={32} />
          Exterior Architecture Studio
        </h1>
        <p className="text-ivory/60 mt-1">Design stunning home exteriors, facades, and architectural concepts</p>
      </motion.div>

      {/* Showcase Carousel */}
      <div className="relative rounded-2xl overflow-hidden aspect-video">
        <motion.img
          key={activePreview}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          src={SHOWCASE[activePreview].img}
          alt={SHOWCASE[activePreview].title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-green/70 via-transparent to-transparent" />
        <div className="absolute bottom-6 left-6">
          <span className="bg-glass text-champagne text-xs px-3 py-1.5 rounded-full border border-champagne/20 font-medium">
            {SHOWCASE[activePreview].title} · {SHOWCASE[activePreview].style}
          </span>
        </div>
        <div className="absolute bottom-6 right-6 flex gap-2">
          {SHOWCASE.map((_, i) => (
            <button key={i} onClick={() => setActivePreview(i)} className={`h-1 rounded-full transition-all ${i === activePreview ? 'bg-champagne w-8' : 'bg-ivory/30 w-4'}`} />
          ))}
        </div>
      </div>

      {/* Inspiration Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {SHOWCASE.map((item, i) => (
          <button
            key={item.title}
            onClick={() => setActivePreview(i)}
            className={`relative rounded-xl overflow-hidden aspect-video group border-2 transition-all ${i === activePreview ? 'border-champagne' : 'border-transparent hover:border-champagne/30'}`}
          >
            <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-deep-green/40 group-hover:bg-deep-green/20 transition-colors" />
            <span className="absolute bottom-2 left-2 text-xs text-ivory font-medium">{item.style}</span>
          </button>
        ))}
      </div>

      {/* Config + Result */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Config */}
        <div className="space-y-6">
          <div className="bg-glass border border-champagne/10 rounded-2xl p-6 space-y-5">
            <h3 className="text-lg font-semibold text-ivory">Configure Your Exterior</h3>

            <div>
              <label className="text-sm text-ivory/60 block mb-3">Architectural Style</label>
              <div className="flex flex-wrap gap-2">
                {EXTERIOR_STYLES.map(s => (
                  <button key={s} onClick={() => setSelectedStyle(s)}
                    className={`text-xs py-1.5 px-3 rounded-full border transition-all ${selectedStyle === s ? 'bg-champagne text-deep-green border-champagne font-semibold' : 'border-champagne/15 text-ivory/60 hover:border-champagne/30'}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm text-ivory/60 block mb-2">Facade Material</label>
              <select value={selectedMaterial} onChange={e => setSelectedMaterial(e.target.value)}
                className="w-full bg-white/5 border border-champagne/10 rounded-xl px-4 py-2.5 text-ivory text-sm focus:outline-none focus:border-champagne/30">
                {FACADE_MATERIALS.map(m => <option key={m} value={m} className="bg-deep-green text-ivory">{m}</option>)}
              </select>
            </div>

            <div>
              <label className="text-sm text-ivory/60 block mb-2">Roof Type</label>
              <select value={selectedRoof} onChange={e => setSelectedRoof(e.target.value)}
                className="w-full bg-white/5 border border-champagne/10 rounded-xl px-4 py-2.5 text-ivory text-sm focus:outline-none focus:border-champagne/30">
                {ROOF_TYPES.map(r => <option key={r} value={r} className="bg-deep-green text-ivory">{r}</option>)}
              </select>
            </div>

            <div>
              <label className="text-sm text-ivory/60 block mb-3">Exterior Color</label>
              <div className="grid grid-cols-4 gap-3">
                {EXTERIOR_COLORS.map(c => (
                  <button key={c.name} onClick={() => setSelectedColor(c)} title={c.name}
                    className={`aspect-square rounded-xl border-2 transition-all ${selectedColor.name === c.name ? 'border-champagne scale-110' : 'border-transparent hover:border-white/20'}`}
                    style={{ backgroundColor: c.hex }} />
                ))}
              </div>
              <p className="text-xs text-ivory/50 mt-2">{selectedColor.name} · {selectedColor.hex}</p>
            </div>

            <button onClick={() => setShowResult(true)}
              className="w-full flex items-center justify-center gap-2 bg-champagne text-deep-green font-semibold py-3.5 rounded-xl hover:bg-champagne/90 transition-colors">
              <Sparkles size={18} /> Generate Exterior Design
            </button>
          </div>
        </div>

        {/* Result */}
        <div>
          {showResult ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="bg-glass border border-champagne/10 rounded-2xl p-8 space-y-5 h-full">
              <h3 className="text-xl font-bold text-ivory flex items-center gap-2">
                <Sparkles size={20} className="text-champagne" />
                Your {selectedStyle} Exterior Plan
              </h3>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Style', value: selectedStyle },
                  { label: 'Material', value: selectedMaterial },
                  { label: 'Roof', value: selectedRoof },
                  { label: 'Color', value: selectedColor.name },
                ].map(item => (
                  <div key={item.label} className="bg-white/5 rounded-xl p-3">
                    <div className="text-xs text-ivory/40 uppercase tracking-wide mb-1">{item.label}</div>
                    <div className="text-sm font-semibold text-ivory">{item.value}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-sm text-ivory/70 leading-relaxed">
                <p>✦ Your <strong className="text-ivory">{selectedStyle}</strong> exterior in <strong className="text-ivory">{selectedColor.name}</strong> will create a striking, cohesive curb presence.</p>
                <p>✦ <strong className="text-ivory">{selectedMaterial}</strong> cladding offers excellent durability and complements the {selectedStyle.toLowerCase()} aesthetic with its natural character.</p>
                <p>✦ The <strong className="text-ivory">{selectedRoof}</strong> roof type reinforces the architectural language — ensure proper waterproofing and drainage detail.</p>
                <p>✦ Exterior lighting: uplighters on the facade, path lighting, and architectural spotlights at key features create dramatic nighttime appeal.</p>
                <p>✦ Landscaping: soften the architecture with curated planting — ornamental grasses, structured hedging, or low-maintenance succulents.</p>
              </div>

              <div className="flex gap-3">
                <button className="flex-1 py-2.5 border border-champagne/20 text-ivory/70 rounded-xl hover:bg-white/5 text-sm transition-colors cursor-pointer" onClick={() => setShowResult(false)}>
                  Modify Design
                </button>
                <button
                  type="button"
                  onClick={() => {
                    savedDesignService.save({
                      title: `${selectedStyle} Exterior Facade`,
                      category: 'exterior',
                      style: selectedStyle,
                      imageUrl: SHOWCASE[activePreview].img,
                      description: `${selectedMaterial} facade with ${selectedRoof} in ${selectedColor.name}.`,
                    })
                    toast.success('Exterior design saved to Saved Designs!')
                  }}
                  className="flex-1 py-2.5 bg-champagne text-deep-green rounded-xl font-semibold text-sm hover:bg-champagne/90 transition-colors cursor-pointer"
                >
                  Save Design
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="bg-glass border border-champagne/10 rounded-2xl p-10 text-center h-full flex flex-col items-center justify-center">
              <ChevronRight size={32} className="text-champagne/30 mx-auto mb-4 rotate-90" />
              <p className="text-ivory/50">Configure your exterior preferences, then generate your personalized architectural design plan.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
