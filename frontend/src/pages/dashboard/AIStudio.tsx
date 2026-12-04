import { useState, useCallback, lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useDropzone } from 'react-dropzone'
import toast from 'react-hot-toast'
import { Wand2, Upload, X, Sparkles, Image, ChevronDown, CheckCircle, Box, ArrowRight } from 'lucide-react'
import {
  analyzePhotoForHome3D,
  saveGeneratedHome3D,
  type Home3DCustomization,
} from '../../services/home3dService'
import { projectService } from '../../services/projectService'
import { savedDesignService } from '../../services/savedDesignService'

const ThreeDViewer = lazy(() => import('../../components/three/ThreeDViewer'))

const DESIGN_STYLES = [
  'Modern', 'Minimalist', 'Luxury', 'Contemporary',
  'Scandinavian', 'Industrial', 'Traditional Indian', 'Mediterranean', 'Japandi',
]

const PROPERTY_TYPES = ['Apartment', 'Villa', 'Bungalow', 'Studio', 'Penthouse', 'Farmhouse']

const ROOM_TYPES = ['Living Room', 'Bedroom', 'Kitchen', 'Bathroom', 'Dining Room', 'Home Office', 'Balcony', 'Exterior/Facade']

interface UploadedFile {
  file: File
  preview: string
  id: string
}

interface DesignResult {
  recommendations: string
  generated?: boolean
  home3d?: Home3DCustomization
  sampledHex?: string
}

export default function AIStudio() {
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [description, setDescription] = useState('')
  const [propertyType, setPropertyType] = useState('')
  const [roomType, setRoomType] = useState('')
  const [selectedStyles, setSelectedStyles] = useState<string[]>([])
  const [dimensions, setDimensions] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<DesignResult | null>(null)
  const [step, setStep] = useState<'upload' | 'details' | 'result'>('upload')

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newFiles = acceptedFiles.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      id: Math.random().toString(36).slice(2),
    }))
    setFiles(prev => [...prev, ...newFiles].slice(0, 5))
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'], 'video/*': ['.mp4', '.webm'] },
    maxSize: 50 * 1024 * 1024,
  })

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id))
  }

  const toggleStyle = (style: string) => {
    setSelectedStyles(prev =>
      prev.includes(style) ? prev.filter(s => s !== style) : [...prev, style]
    )
  }

  const handleSubmit = async () => {
    if (!description) { alert('Please describe your design vision'); return }
    setLoading(true)
    setStep('result')

    // Analyze uploaded photo (if provided) to configure an interactive 3D home layout
    const primaryImage = files.find((f) => f.file.type.startsWith('image/'))
    const analyzed3D = await analyzePhotoForHome3D({
      imageUrl: primaryImage?.preview,
      fileName: primaryImage?.file.name || files[0]?.file.name || 'Custom Brief',
      style: selectedStyles[0] || 'Modern',
      roomType: roomType || 'Living Room',
      propertyType: propertyType || 'Villa',
      dimensions,
    })
    saveGeneratedHome3D(analyzed3D.config)

    try {
      const apiUrl = import.meta.env.VITE_API_URL || ''
      const response = await fetch(`${apiUrl}/api/v1/projects/ai-analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          description,
          style_preferences: selectedStyles,
          room_dimensions: dimensions,
          property_type: propertyType,
          room_type: roomType,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setResult({
          ...data,
          home3d: analyzed3D.config,
          sampledHex: analyzed3D.sampledHex,
        })
      } else {
        throw new Error('API unavailable')
      }
    } catch {
      // Backend not running — show demo result + photo-derived 3D concept
      setResult({
        recommendations: generateDemoRecommendations(description, selectedStyles, roomType),
        generated: false,
        home3d: analyzed3D.config,
        sampledHex: analyzed3D.sampledHex,
      })
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setFiles([])
    setDescription('')
    setSelectedStyles([])
    setDimensions('')
    setPropertyType('')
    setRoomType('')
    setResult(null)
    setStep('upload')
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-ivory flex items-center gap-3">
          <Wand2 className="text-champagne" size={32} />
          AI Design Studio
        </h1>
        <p className="text-ivory/60 mt-1">Upload your space and receive AI-powered design transformation recommendations</p>
      </motion.div>

      {/* Progress Steps */}
      <div className="flex items-center gap-4">
        {[
          { key: 'upload', label: '1. Upload' },
          { key: 'details', label: '2. Describe' },
          { key: 'result', label: '3. Results' },
        ].map((s, i) => (
          <div key={s.key} className="flex items-center gap-4">
            <div className={`flex items-center gap-2 text-sm font-medium transition-colors ${step === s.key ? 'text-champagne' : (step === 'result' || (step === 'details' && i === 0)) ? 'text-ivory/50' : 'text-ivory/30'}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step === s.key ? 'bg-champagne text-deep-green' : 'bg-white/10 text-ivory/40'}`}>
                {i + 1}
              </div>
              {s.label}
            </div>
            {i < 2 && <div className="w-8 h-px bg-champagne/20" />}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* STEP 1: UPLOAD */}
        {step === 'upload' && (
          <motion.div key="upload" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-2xl p-16 text-center cursor-pointer transition-all duration-200 ${
                isDragActive ? 'border-champagne bg-champagne/5' : 'border-champagne/20 hover:border-champagne/40 hover:bg-white/2'
              }`}
            >
              <input {...getInputProps()} />
              <div className="w-20 h-20 rounded-full bg-champagne/10 flex items-center justify-center mx-auto mb-6">
                <Upload size={32} className="text-champagne" />
              </div>
              <h3 className="text-xl font-semibold text-ivory mb-2">
                {isDragActive ? 'Drop your files here' : 'Upload Your Space'}
              </h3>
              <p className="text-ivory/50 mb-4 max-w-sm mx-auto">
                Drag & drop photos or videos of your room, home exterior, or garden
              </p>
              <div className="inline-flex items-center gap-2 bg-champagne text-deep-green font-semibold px-6 py-2.5 rounded-full hover:bg-champagne/90 transition-colors text-sm">
                <Image size={16} /> Choose Files
              </div>
              <p className="text-xs text-ivory/30 mt-4">JPG, PNG, WEBP, MP4 · Max 50MB per file · Up to 5 files</p>
            </div>

            {files.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {files.map(f => (
                  <div key={f.id} className="relative group aspect-square rounded-xl overflow-hidden bg-white/5">
                    <img src={f.preview} alt={f.file.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-deep-green/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button onClick={() => removeFile(f.id)} className="bg-red-500 text-white rounded-full p-1.5">
                        <X size={14} />
                      </button>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-deep-green/80 to-transparent p-2">
                      <p className="text-xs text-ivory truncate">{f.file.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-between items-center">
              <p className="text-sm text-ivory/40">{files.length > 0 ? `${files.length} file(s) selected` : 'No files yet — uploads are optional'}</p>
              <button
                onClick={() => setStep('details')}
                className="flex items-center gap-2 bg-champagne text-deep-green font-semibold px-8 py-3 rounded-full hover:bg-champagne/90 transition-colors"
              >
                Continue <ChevronDown className="rotate-[-90deg]" size={16} />
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 2: DETAILS */}
        {step === 'details' && (
          <motion.div key="details" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm text-ivory/60 block mb-2">Property Type</label>
                <select
                  value={propertyType}
                  onChange={e => setPropertyType(e.target.value)}
                  className="w-full bg-white/5 border border-champagne/10 focus:border-champagne/40 rounded-xl px-4 py-3 text-ivory focus:outline-none"
                >
                  <option value="">Select property type...</option>
                  {PROPERTY_TYPES.map(t => <option key={t} value={t.toLowerCase()}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm text-ivory/60 block mb-2">Room / Area Type</label>
                <select
                  value={roomType}
                  onChange={e => setRoomType(e.target.value)}
                  className="w-full bg-white/5 border border-champagne/10 focus:border-champagne/40 rounded-xl px-4 py-3 text-ivory focus:outline-none"
                >
                  <option value="">Select room type...</option>
                  {ROOM_TYPES.map(t => <option key={t} value={t.toLowerCase()}>{t}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="text-sm text-ivory/60 block mb-2">Approximate Dimensions (optional)</label>
              <input
                type="text"
                value={dimensions}
                onChange={e => setDimensions(e.target.value)}
                placeholder="e.g. 15ft x 20ft, or 250 sq ft"
                className="w-full bg-white/5 border border-champagne/10 focus:border-champagne/40 rounded-xl px-4 py-3 text-ivory placeholder-ivory/30 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-sm text-ivory/60 block mb-3">Design Styles <span className="text-champagne/60">(select all that apply)</span></label>
              <div className="flex flex-wrap gap-3">
                {DESIGN_STYLES.map(style => (
                  <button
                    key={style}
                    onClick={() => toggleStyle(style)}
                    className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                      selectedStyles.includes(style)
                        ? 'bg-champagne text-deep-green border-champagne'
                        : 'border-champagne/20 text-ivory/60 hover:border-champagne/40 hover:text-ivory'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm text-ivory/60 block mb-2">Describe Your Vision *</label>
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Describe what you want to achieve. E.g. 'I want a serene, light-filled living room with natural materials, earthy tones, and an open feel. Currently it feels dark and cluttered. I love Scandinavian design with warm touches...'"
                rows={5}
                className="w-full bg-white/5 border border-champagne/10 focus:border-champagne/40 rounded-xl px-4 py-3 text-ivory placeholder-ivory/30 focus:outline-none resize-none"
              />
              <p className="text-xs text-ivory/40 mt-1">{description.length} characters — more detail = better results</p>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setStep('upload')}
                className="px-6 py-3 border border-champagne/20 text-ivory/70 rounded-full hover:bg-white/5 transition-colors"
              >
                ← Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={!description}
                className="flex-1 flex items-center justify-center gap-3 bg-champagne text-deep-green font-semibold py-3 rounded-full hover:bg-champagne/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Sparkles size={18} />
                Generate AI Design Recommendations
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 3: RESULT */}
        {step === 'result' && (
          <motion.div key="result" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-24 gap-6">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full border-2 border-champagne/20 flex items-center justify-center">
                    <Sparkles size={32} className="text-champagne animate-pulse" />
                  </div>
                  <div className="absolute inset-0 rounded-full border-2 border-champagne border-t-transparent animate-spin" />
                </div>
                <div className="text-center">
                  <p className="text-ivory font-semibold text-lg">AI Architect is analyzing your space...</p>
                  <p className="text-ivory/50 text-sm mt-2">Generating personalized design recommendations</p>
                </div>
                <div className="flex gap-2">
                  {['Analyzing space', 'Matching styles', 'Selecting materials', 'Finalizing plan'].map((s, i) => (
                    <motion.div
                      key={s}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.5 }}
                      className="text-xs text-ivory/40 bg-white/5 px-3 py-1.5 rounded-full"
                    >
                      {s}
                    </motion.div>
                  ))}
                </div>
              </div>
            ) : result ? (
              <div className="space-y-6">
                <div className="flex items-center gap-3 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                  <CheckCircle size={20} className="text-emerald-400 shrink-0" />
                  <div>
                    <p className="text-emerald-400 font-semibold text-sm">Design Analysis Complete</p>
                    <p className="text-ivory/50 text-xs mt-0.5">
                      {result.generated ? 'AI-powered recommendations generated via Gemini' : 'Demo recommendations — connect backend for real AI analysis'}
                    </p>
                  </div>
                </div>

                {!result.generated && (
                  <div className="p-4 bg-champagne/10 border border-champagne/20 rounded-xl">
                    <p className="text-champagne text-xs uppercase tracking-[0.16em] font-semibold mb-1">Local Studio Mode</p>
                    <p className="text-ivory/60 text-xs">Connect the FastAPI backend with your GEMINI_API_KEY for live Gemini vision analysis.</p>
                  </div>
                )}

                {result.home3d && (
                  <div className="bg-glass border border-champagne/20 rounded-2xl p-6 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-bold text-ivory flex items-center gap-2">
                          <Box size={19} className="text-champagne" />
                          Interactive 3D Home Concept (Generated from Your Input)
                        </h3>
                        <p className="text-xs text-ivory/60 mt-1">
                          {result.home3d.photoSummary}. Press &ldquo;Open Main Door · Video Tour&rdquo;, switch between Bedroom/Kitchen, or customize curtains, bedsheets &amp; TV panel below.
                        </p>
                      </div>
                      <Link
                        to="/dashboard/viewer"
                        className="inline-flex items-center gap-1.5 bg-champagne text-deep-green text-xs font-semibold px-4 py-2 rounded-full hover:bg-champagne/90 transition-colors shrink-0 self-start sm:self-auto"
                      >
                        Full 3D Studio
                        <ArrowRight size={13} />
                      </Link>
                    </div>

                    <Suspense
                      fallback={
                        <div className="h-80 rounded-2xl bg-deep-green/70 flex items-center justify-center text-ivory/60 text-sm">
                          Building your 3D home layout...
                        </div>
                      }
                    >
                      <ThreeDViewer
                        initialConfig={result.home3d}
                        showCustomizer
                        onConfigChange={(next) => saveGeneratedHome3D(next)}
                      />
                    </Suspense>

                    <p className="text-[11px] text-ivory/45">
                      Note: This parametric 3D model is configured from your uploaded photo palette &amp; design brief. Exact millimeter photogrammetry from raw photos requires dedicated multi-angle 3D scanning.
                    </p>
                  </div>
                )}

                <div className="bg-glass border border-champagne/10 rounded-2xl p-8">
                  <h3 className="text-xl font-bold text-ivory mb-6 flex items-center gap-2">
                    <Sparkles size={20} className="text-champagne" />
                    Your Design Recommendations
                  </h3>
                  <div className="prose prose-invert max-w-none">
                    {result.recommendations.split('\n').map((line, i) => {
                      if (line.startsWith('##') || line.startsWith('**')) {
                        return <h4 key={i} className="text-champagne font-semibold mt-6 mb-2 text-sm uppercase tracking-wide">{line.replace(/[#*]/g, '').trim()}</h4>
                      }
                      if (line.startsWith('-') || line.startsWith('•')) {
                        return <div key={i} className="flex gap-2 mb-1"><span className="text-champagne mt-1">•</span><p className="text-ivory/70 text-sm">{line.replace(/^[-•]\s*/, '')}</p></div>
                      }
                      if (line.trim()) {
                        return <p key={i} className="text-ivory/70 text-sm mb-3 leading-relaxed">{line}</p>
                      }
                      return <div key={i} className="h-2" />
                    })}
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={reset}
                    className="flex-1 py-3 border border-champagne/20 text-ivory/70 rounded-full hover:bg-white/5 transition-colors font-medium cursor-pointer"
                  >
                    New Design Request
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const styleName = selectedStyles[0] || 'Modern'
                      const roomLabel = roomType || 'Home Space'
                      projectService.create({
                        title: `${styleName} ${roomLabel}`,
                        description: description.slice(0, 180),
                        property_type: (propertyType || 'residential').toLowerCase(),
                      })
                      savedDesignService.save({
                        title: `${styleName} ${roomLabel}`,
                        category: 'ai-studio',
                        style: styleName,
                        imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
                        description: description.slice(0, 140),
                      })
                      toast.success('Saved to My Projects & Saved Designs!')
                    }}
                    className="flex-1 py-3 bg-champagne text-deep-green rounded-full font-semibold hover:bg-champagne/90 transition-colors cursor-pointer"
                  >
                    Save to Projects
                  </button>
                </div>
              </div>
            ) : null}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function generateDemoRecommendations(description: string, styles: string[], roomType: string): string {
  const style = styles[0] || 'Modern'
  const room = roomType || 'living space'
  return `## Design Concept: ${style} ${room.charAt(0).toUpperCase() + room.slice(1)} Transformation

Based on your description, here is a comprehensive design recommendation tailored to your vision:

**Overall Design Direction**
Your space calls for a thoughtfully curated ${style.toLowerCase()} aesthetic that balances form and function. The design will prioritize clean lines, intentional material choices, and a cohesive color story that feels both elevated and livable.

## Color Palette
- **Primary:** Warm Ivory (#F5F0E8) for walls — creates an airy, light-reflective base
- **Secondary:** Deep Forest Green (#173D32) for accent walls or cabinetry
- **Accent:** Champagne Gold (#C5A46D) for hardware, fixtures, and decorative elements
- **Neutral:** Charcoal (#202522) for grounding elements like rugs or frames

## Furniture Recommendations
- Invest in a statement sofa in bouclé or textured linen — choose Natural Oat or Warm Sand tones
- Add a solid wood coffee table (walnut or teak) with organic forms — no sharp corners
- Layer seating with accent chairs in complementary fabrics
- Consider built-in shelving for a custom, elevated look

## Materials & Finishes
- **Flooring:** Wide-plank engineered oak with matte finish (120-180mm width)
- **Walls:** Limewash paint or microcement texture for depth without pattern
- **Textiles:** Natural linen, cotton velvet, and wool for layering
- **Metals:** Brushed brass or matte gold for warmth and sophistication

## Lighting Design
- **Ambient:** Recessed warm-white LEDs (2700K) on dimmers
- **Task:** Articulating floor lamp beside reading areas
- **Statement:** A sculptural pendant or chandelier as focal point
- **Accent:** Picture lights, shelf lighting for atmosphere

## Space Planning Notes
- Clear 90cm walkways around all furniture clusters
- Position seating to face a focal point (fireplace, feature wall, or view)
- Use an area rug to define the conversation zone
- Keep one wall relatively clear to avoid visual clutter

## Key Design Elements
${description.length > 20 ? `- Responding specifically to your brief: "${description.slice(0, 100)}..."` : ''}
- Introduce indoor plants (fiddle leaf fig, olive tree, or sculptural cactus) for organic life
- Artwork: 1-2 large-scale pieces rather than a gallery wall
- Declutter ruthlessly — this style demands intentional curation

*Note: This is a demonstration recommendation. Connect the backend with your GEMINI_API_KEY for personalized AI analysis of your uploaded images and specific requirements.*`
}
