import { useState } from 'react'
import { motion } from 'framer-motion'
import { Compass, Info, CheckCircle, AlertCircle } from 'lucide-react'

const DIRECTIONS = ['North', 'North-East', 'East', 'South-East', 'South', 'South-West', 'West', 'North-West']
const ROOM_LIST = [
  { name: 'Main Entrance', code: '01', ideal: ['North', 'North-East', 'East'], avoid: ['South', 'South-West'] },
  { name: 'Living Room', code: '02', ideal: ['North', 'East', 'North-East'], avoid: ['South-West'] },
  { name: 'Kitchen', code: '03', ideal: ['South-East', 'East'], avoid: ['North-East', 'North', 'West'] },
  { name: 'Master Bedroom', code: '04', ideal: ['South-West', 'South', 'West'], avoid: ['North-East', 'East'] },
  { name: 'Bathroom', code: '05', ideal: ['West', 'North-West', 'South'], avoid: ['North-East', 'East', 'South-East'] },
  { name: 'Prayer Room', code: '06', ideal: ['North-East', 'East', 'North'], avoid: ['South', 'West', 'South-West'] },
  { name: 'Study/Office', code: '07', ideal: ['North', 'East', 'North-East'], avoid: ['South', 'West'] },
  { name: 'Staircase', code: '08', ideal: ['South', 'West', 'South-West'], avoid: ['North-East', 'Centre'] },
]

export default function VastuAssistant() {
  const [houseDirection, setHouseDirection] = useState('')
  const [roomDirections, setRoomDirections] = useState<Record<string, string>>({})
  const [propertyLayout, setPropertyLayout] = useState('')
  const [showAnalysis, setShowAnalysis] = useState(false)

  const setRoomDirection = (room: string, dir: string) =>
    setRoomDirections(prev => ({ ...prev, [room]: dir }))

  const getScore = (room: { ideal: string[]; avoid: string[] }, direction: string) => {
    if (!direction) return 'neutral'
    if (room.ideal.includes(direction)) return 'ideal'
    if (room.avoid.includes(direction)) return 'avoid'
    return 'neutral'
  }

  const handleAnalyze = () => {
    if (!houseDirection) { alert('Please select your house main direction'); return }
    setShowAnalysis(true)
  }

  const scoreColors = {
    ideal: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400',
    avoid: 'bg-red-500/15 border-red-500/30 text-red-400',
    neutral: 'bg-white/5 border-champagne/10 text-ivory/50',
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-ivory flex items-center gap-3">
          <Compass className="text-champagne" size={32} />
          Vastu Assistant
        </h1>
        <p className="text-ivory/60 mt-1">Traditional Indian architectural guidance for harmonious living spaces</p>
      </motion.div>

      {/* Disclaimer */}
      <div className="flex gap-3 p-5 bg-champagne/10 border border-champagne/20 rounded-2xl">
        <Info size={18} className="text-champagne shrink-0 mt-0.5" />
        <div>
          <p className="text-champagne font-semibold text-sm mb-1">Traditional Guidance Disclaimer</p>
          <p className="text-ivory/60 text-sm leading-relaxed">
            Vastu Shastra recommendations presented here are based on traditional Indian architectural wisdom passed down over millennia.
            They are <strong className="text-ivory">not scientifically proven</strong> and should be treated as cultural guidelines, not certified guarantees.
            Adapt them to your practical needs, structural requirements, and local building regulations.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div className="bg-glass border border-champagne/10 rounded-2xl p-6 space-y-5">
            <h3 className="text-lg font-semibold text-ivory">Property Details</h3>

            <div>
              <label className="text-sm text-ivory/60 block mb-3">Main Door / House Facing Direction *</label>
              <div className="grid grid-cols-4 gap-2">
                {DIRECTIONS.map(dir => (
                  <button key={dir} onClick={() => setHouseDirection(dir)}
                    className={`py-2 text-xs rounded-xl border transition-all font-medium ${houseDirection === dir ? 'bg-champagne text-deep-green border-champagne' : 'border-champagne/15 text-ivory/60 hover:border-champagne/30 hover:text-ivory'}`}>
                    {dir}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm text-ivory/60 block mb-2">Property Layout Description</label>
              <textarea
                value={propertyLayout}
                onChange={e => setPropertyLayout(e.target.value)}
                placeholder="Describe your home layout. E.g. 2BHK apartment, 3rd floor, east-facing building, L-shaped layout..."
                rows={3}
                className="w-full bg-white/5 border border-champagne/10 focus:border-champagne/40 rounded-xl px-4 py-3 text-ivory placeholder-ivory/30 focus:outline-none resize-none text-sm"
              />
            </div>

            <h4 className="text-sm font-semibold text-ivory/60 uppercase tracking-wide pt-2">Room Directions (Optional)</h4>
            {ROOM_LIST.map(room => (
              <div key={room.name} className="flex items-center gap-3">
                <span className="font-mono text-xs text-champagne/80 w-6">{room.code}</span>
                <span className="text-sm text-ivory/70 flex-1">{room.name}</span>
                <select
                  value={roomDirections[room.name] || ''}
                  onChange={e => setRoomDirection(room.name, e.target.value)}
                  className="bg-white/5 border border-champagne/10 rounded-lg px-3 py-1.5 text-xs text-ivory focus:outline-none w-36"
                >
                  <option value="" className="bg-deep-green text-ivory">Unknown</option>
                  {DIRECTIONS.map(d => <option key={d} value={d} className="bg-deep-green text-ivory">{d}</option>)}
                </select>
              </div>
            ))}

            <button onClick={handleAnalyze}
              className="w-full flex items-center justify-center gap-2 bg-champagne text-deep-green font-semibold py-3.5 rounded-xl hover:bg-champagne/90 transition-colors mt-2">
              <Compass size={18} /> Analyze Vastu
            </button>
          </div>
        </div>

        {/* Result Section */}
        <div>
          {showAnalysis ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <div className="bg-glass border border-champagne/10 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-ivory mb-5 flex items-center gap-2">
                  <Compass size={18} className="text-champagne" />
                  Vastu Analysis — {houseDirection} Facing Home
                </h3>

                <div className="space-y-3">
                  {ROOM_LIST.map(room => {
                    const dir = roomDirections[room.name]
                    const score = getScore(room, dir)
                    return (
                      <div key={room.name} className={`flex items-start gap-3 p-4 rounded-xl border ${scoreColors[score]}`}>
                        <span className="font-mono text-xs text-champagne mt-0.5">{room.code}</span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-semibold">{room.name}</span>
                            {dir && <span className="text-xs opacity-70">· {dir}</span>}
                          </div>
                          {score === 'ideal' && <p className="text-xs mt-1 opacity-80">✓ Excellent placement — aligns with Vastu principles for this room.</p>}
                          {score === 'avoid' && <p className="text-xs mt-1 opacity-80">⚠ Not ideal per Vastu. Best directions: {room.ideal.join(', ')}.</p>}
                          {score === 'neutral' && <p className="text-xs mt-1 opacity-70">Acceptable placement. Ideal: {room.ideal.join(', ')}.</p>}
                          {!dir && <p className="text-xs mt-1 opacity-60">Direction not specified. Ideal: {room.ideal.join(', ')}.</p>}
                        </div>
                        {score === 'ideal' && <CheckCircle size={16} className="shrink-0" />}
                        {score === 'avoid' && <AlertCircle size={16} className="shrink-0" />}
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="bg-glass border border-champagne/10 rounded-2xl p-6">
                <h4 className="text-champagne font-semibold text-sm uppercase tracking-wide mb-4">General Vastu Tips for {houseDirection} Facing Homes</h4>
                <div className="space-y-2 text-sm text-ivory/70">
                  {houseDirection === 'North' || houseDirection === 'North-East' || houseDirection === 'East' ? (
                    <>
                      <p>✦ Highly auspicious direction — associated with prosperity and positive energy flow.</p>
                      <p>✦ Keep the North-East corner open, light, and clutter-free — avoid heavy structures here.</p>
                      <p>✦ Ensure good ventilation from the North and East for natural light and airflow.</p>
                      <p>✦ Water features (fountain, tank) are ideal in the North-East zone.</p>
                    </>
                  ) : (
                    <>
                      <p>✦ This direction can be made harmonious with thoughtful design and energy balancing.</p>
                      <p>✦ Ensure the main door area is well-lit with a welcoming threshold.</p>
                      <p>✦ Place heavy furniture and storage in the South-West to anchor the home's energy.</p>
                      <p>✦ Keep the North-East corner of your home clean, light, and clutter-free regardless.</p>
                    </>
                  )}
                  <p>✦ Use earthy, natural colors — greens, creams, and terracottas — for grounding and warmth.</p>
                  <p>✦ Maintain a clean, unobstructed pathway at the main entrance to invite positive energy.</p>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="bg-glass border border-champagne/10 rounded-2xl p-10 text-center h-full flex flex-col items-center justify-center gap-4">
              <div className="w-20 h-20 rounded-full bg-champagne/10 flex items-center justify-center">
                <Compass size={36} className="text-champagne/50" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-ivory/60 mb-2">Vastu Analysis</h3>
                <p className="text-ivory/40 text-sm max-w-xs mx-auto">Select your house facing direction and add room positions to receive a comprehensive Vastu analysis.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
