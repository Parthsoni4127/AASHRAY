import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { Flower2, Sparkles, Upload, ChevronRight } from 'lucide-react'
import { useDropzone } from 'react-dropzone'
import { savedDesignService } from '../../services/savedDesignService'

const SPACE_TYPES = ['Balcony (Small < 50 sqft)', 'Balcony (Medium 50-100 sqft)', 'Terrace', 'Courtyard', 'Garden (Small)', 'Garden (Large)', 'Rooftop']
const GARDEN_STYLES = ['Modern Minimalist', 'Tropical Paradise', 'Japanese Zen', 'Mediterranean', 'English Cottage', 'Desert/Arid', 'Indian Traditional']
const PLANT_PREFS = ['Low Maintenance', 'Flowering Plants', 'Herbs & Vegetables', 'Shade Plants', 'Succulents', 'Climbers & Creepers', 'Trees & Palms', 'Air-Purifying Plants']
const FURNITURE_OPTS = ['Outdoor Seating', 'Dining Table', 'Hammock', 'Swing/Jhoola', 'Sunlounger', 'Fire Pit', 'Water Feature', 'Raised Planter Beds']

const GARDEN_IMAGES = [
  'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
  'https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=800&q=80',
]

export default function GardenDesigner() {
  const [preview, setPreview] = useState<string | null>(null)
  const [spaceType, setSpaceType] = useState('')
  const [gardenStyle, setGardenStyle] = useState('')
  const [plantPrefs, setPlantPrefs] = useState<string[]>([])
  const [furnitureOpts, setFurnitureOpts] = useState<string[]>([])
  const [showResult, setShowResult] = useState(false)
  const [showcaseIdx, setShowcaseIdx] = useState(0)

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'image/*': [] },
    maxFiles: 1,
    onDrop: files => {
      if (files[0]) setPreview(URL.createObjectURL(files[0]))
    },
  })

  const toggle = (arr: string[], setArr: (v: string[]) => void, val: string) =>
    setArr(arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val])

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-ivory flex items-center gap-3">
          <Flower2 className="text-champagne" size={32} />
          Balcony & Garden Designer
        </h1>
        <p className="text-ivory/60 mt-1">Transform your outdoor space into a lush, serene sanctuary</p>
      </motion.div>

      {/* Inspiration */}
      <div className="relative rounded-2xl overflow-hidden aspect-video">
        <motion.img key={showcaseIdx} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}
          src={GARDEN_IMAGES[showcaseIdx]} alt="Garden inspiration" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-green/70 to-transparent" />
        <div className="absolute bottom-6 left-6">
          <span className="bg-glass text-champagne text-xs px-3 py-1.5 rounded-full border border-champagne/20 font-medium">Garden Inspiration</span>
        </div>
        <div className="absolute bottom-6 right-6 flex gap-2">
          {GARDEN_IMAGES.map((_, i) => (
            <button key={i} onClick={() => setShowcaseIdx(i)} className={`h-1 rounded-full transition-all ${i === showcaseIdx ? 'bg-champagne w-8' : 'bg-ivory/30 w-4'}`} />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Config */}
        <div className="space-y-5">
          {/* Upload */}
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${isDragActive ? 'border-champagne bg-champagne/5' : 'border-champagne/20 hover:border-champagne/40'}`}
          >
            <input {...getInputProps()} />
            {preview ? (
              <div className="relative">
                <img src={preview} alt="Upload preview" className="w-full h-40 object-cover rounded-xl mb-3" />
                <p className="text-sm text-champagne">Photo uploaded · Click to change</p>
              </div>
            ) : (
              <>
                <Upload size={28} className="text-champagne/50 mx-auto mb-3" />
                <p className="text-sm text-ivory/60">Upload your balcony or garden photo</p>
                <p className="text-xs text-ivory/30 mt-1">Optional — helps personalize recommendations</p>
              </>
            )}
          </div>

          {/* Space Type */}
          <div className="bg-glass border border-champagne/10 rounded-2xl p-5">
            <label className="text-sm text-ivory/60 block mb-3">Space Type</label>
            <div className="space-y-2">
              {SPACE_TYPES.map(s => (
                <button key={s} onClick={() => setSpaceType(s)}
                  className={`w-full text-left text-sm py-2 px-4 rounded-xl border transition-all ${spaceType === s ? 'bg-champagne/15 border-champagne/40 text-champagne' : 'border-champagne/10 text-ivory/60 hover:border-champagne/25 hover:text-ivory'}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Garden Style */}
          <div className="bg-glass border border-champagne/10 rounded-2xl p-5">
            <label className="text-sm text-ivory/60 block mb-3">Garden Style</label>
            <div className="flex flex-wrap gap-2">
              {GARDEN_STYLES.map(s => (
                <button key={s} onClick={() => setGardenStyle(s)}
                  className={`text-xs py-1.5 px-3 rounded-full border transition-all ${gardenStyle === s ? 'bg-champagne text-deep-green border-champagne font-semibold' : 'border-champagne/15 text-ivory/60 hover:border-champagne/30'}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Plants */}
          <div className="bg-glass border border-champagne/10 rounded-2xl p-5">
            <label className="text-sm text-ivory/60 block mb-3">Plant Preferences</label>
            <div className="flex flex-wrap gap-2">
              {PLANT_PREFS.map(p => (
                <button key={p} onClick={() => toggle(plantPrefs, setPlantPrefs, p)}
                  className={`text-xs py-1.5 px-3 rounded-full border transition-all ${plantPrefs.includes(p) ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300' : 'border-champagne/15 text-ivory/60 hover:border-champagne/30'}`}>
                  🌿 {p}
                </button>
              ))}
            </div>
          </div>

          {/* Furniture */}
          <div className="bg-glass border border-champagne/10 rounded-2xl p-5">
            <label className="text-sm text-ivory/60 block mb-3">Outdoor Furniture</label>
            <div className="flex flex-wrap gap-2">
              {FURNITURE_OPTS.map(f => (
                <button key={f} onClick={() => toggle(furnitureOpts, setFurnitureOpts, f)}
                  className={`text-xs py-1.5 px-3 rounded-full border transition-all ${furnitureOpts.includes(f) ? 'bg-champagne/20 border-champagne/40 text-champagne' : 'border-champagne/15 text-ivory/60 hover:border-champagne/30'}`}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          <button onClick={() => setShowResult(true)} disabled={!spaceType || !gardenStyle}
            className="w-full flex items-center justify-center gap-2 bg-champagne text-deep-green font-semibold py-3.5 rounded-xl hover:bg-champagne/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
            <Sparkles size={18} /> Design My Garden
          </button>
        </div>

        {/* Result */}
        <div>
          {showResult ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-glass border border-champagne/10 rounded-2xl p-8 space-y-6">
              <h3 className="text-xl font-bold text-ivory flex items-center gap-2">
                <Flower2 size={20} className="text-champagne" />
                Your {gardenStyle} {spaceType} Plan
              </h3>

              <div className="space-y-4 text-sm text-ivory/70 leading-relaxed">
                <div>
                  <h4 className="text-champagne font-semibold text-xs uppercase tracking-wide mb-2">Layout Concept</h4>
                  <p>For your <strong className="text-ivory">{spaceType}</strong> in <strong className="text-ivory">{gardenStyle}</strong> style, create distinct zones: a relaxation corner, a planting zone, and a movement pathway. This prevents the space from feeling cluttered while maximizing usability.</p>
                </div>

                {plantPrefs.length > 0 && (
                  <div>
                    <h4 className="text-champagne font-semibold text-xs uppercase tracking-wide mb-2">Recommended Plants</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {plantPrefs.includes('Low Maintenance') && <div className="bg-white/5 rounded-lg p-2 text-xs"><strong className="text-ivory">Snake Plant</strong><br />Zero care needed</div>}
                      {plantPrefs.includes('Flowering Plants') && <div className="bg-white/5 rounded-lg p-2 text-xs"><strong className="text-ivory">Bougainvillea</strong><br />Vibrant, sun-loving</div>}
                      {plantPrefs.includes('Herbs & Vegetables') && <div className="bg-white/5 rounded-lg p-2 text-xs"><strong className="text-ivory">Mint & Tulsi</strong><br />Useful + aromatic</div>}
                      {plantPrefs.includes('Air-Purifying Plants') && <div className="bg-white/5 rounded-lg p-2 text-xs"><strong className="text-ivory">Peace Lily</strong><br />Air-purifying champion</div>}
                      <div className="bg-white/5 rounded-lg p-2 text-xs"><strong className="text-ivory">Golden Pothos</strong><br />Versatile climber</div>
                      <div className="bg-white/5 rounded-lg p-2 text-xs"><strong className="text-ivory">ZZ Plant</strong><br />Drought tolerant</div>
                    </div>
                  </div>
                )}

                {furnitureOpts.length > 0 && (
                  <div>
                    <h4 className="text-champagne font-semibold text-xs uppercase tracking-wide mb-2">Furniture & Features</h4>
                    <p>Selected elements: <strong className="text-ivory">{furnitureOpts.join(', ')}</strong>. Use weather-resistant teak, aluminium, or powder-coated steel for longevity. Add outdoor cushions in UV-resistant fabric for comfort.</p>
                  </div>
                )}

                <div>
                  <h4 className="text-champagne font-semibold text-xs uppercase tracking-wide mb-2">Lighting</h4>
                  <p>String lights overhead create ambiance. Solar-powered path lights define edges safely. Uplighters on feature plants create drama at night. Use warm white (2700K) throughout.</p>
                </div>

                <div>
                  <h4 className="text-champagne font-semibold text-xs uppercase tracking-wide mb-2">Maintenance Schedule</h4>
                  <p>Water plants every 2-3 days in summer, weekly in winter. Fertilize monthly during growing season (March–September in India). Prune and deadhead flowers monthly.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <button onClick={() => setShowResult(false)} className="flex-1 py-2.5 border border-champagne/20 text-ivory/70 rounded-xl hover:bg-white/5 text-sm transition-colors cursor-pointer">
                  Adjust
                </button>
                <button
                  type="button"
                  onClick={() => {
                    savedDesignService.save({
                      title: `${gardenStyle} ${spaceType}`,
                      category: 'garden',
                      style: gardenStyle,
                      imageUrl: GARDEN_IMAGES[showcaseIdx],
                      description: `Outdoor ${spaceType} featuring ${plantPrefs.join(', ') || 'curated plants'}.`,
                    })
                    toast.success('Garden design saved to Saved Designs!')
                  }}
                  className="flex-1 py-2.5 bg-champagne text-deep-green rounded-xl font-semibold text-sm hover:bg-champagne/90 transition-colors cursor-pointer"
                >
                  Save Design
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="bg-glass border border-champagne/10 rounded-2xl p-10 text-center h-full flex flex-col items-center justify-center gap-4">
              <div className="w-20 h-20 rounded-full bg-champagne/10 flex items-center justify-center">
                <Flower2 size={36} className="text-champagne/50" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-ivory/60 mb-2">Garden Design</h3>
                <p className="text-ivory/40 text-sm max-w-xs mx-auto">Select your space type and style preferences, then generate your personalized garden plan.</p>
              </div>
              <ChevronRight size={20} className="text-champagne/30 rotate-90" />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
