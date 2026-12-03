import { useState } from 'react'
import { motion } from 'framer-motion'
import { Bot, Send, Trash2, Sparkles, MessageCircle } from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const SUGGESTED_QUESTIONS = [
  'What design style suits a small apartment?',
  'How do I choose the right flooring?',
  'Tips for maximizing natural light indoors',
  'What is the best kitchen layout for cooking?',
  'How to make a bedroom feel more luxurious?',
  'Vastu tips for a new home main entrance',
]

const DEMO_RESPONSES: Record<string, string> = {
  default: `I'm **Aashray AI Architect** — your personal design expert! 🏠

I can help you with:
- **Interior design** for every room (living, bedroom, kitchen, bathroom)
- **Exterior architecture** — facades, landscaping, lighting
- **Space planning** and furniture arrangement
- **Material selection** — flooring, walls, fabrics, finishes
- **Color palette** creation for any style
- **Vastu Shastra** guidance for harmonious living
- **Garden & balcony** design ideas

Connect the backend with your **GEMINI_API_KEY** for real AI-powered responses. For now, ask me anything and I'll provide helpful architectural guidance!

What would you like to design or improve today?`,
}

export default function AIArchitect() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: DEMO_RESPONSES.default,
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [sessionId] = useState(() => `session-${Math.random().toString(36).slice(2)}`)

  const sendMessage = async (text?: string) => {
    const content = text || input.trim()
    if (!content) return

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000'
      const res = await fetch(`${apiUrl}/api/v1/chat/message`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ session_id: sessionId, content }),
      })
      if (!res.ok) throw new Error('API unavailable')
      const data = await res.json()
      setMessages(prev => [...prev, {
        id: Date.now().toString() + 'a',
        role: 'assistant',
        content: data.message,
        timestamp: new Date(),
      }])
    } catch {
      // Demo mode response
      const demoReply = generateDemoReply(content)
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: Date.now().toString() + 'a',
          role: 'assistant',
          content: demoReply,
          timestamp: new Date(),
        }])
        setLoading(false)
      }, 1200)
      return
    }
    setLoading(false)
  }

  const clearChat = () => {
    setMessages([{ id: '1', role: 'assistant', content: DEMO_RESPONSES.default, timestamp: new Date() }])
  }

  const formatContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      if (line.startsWith('**') && line.endsWith('**')) {
        return <p key={i} className="font-bold text-champagne mb-1">{line.replace(/\*\*/g, '')}</p>
      }
      if (line.startsWith('- ') || line.startsWith('• ')) {
        return <div key={i} className="flex gap-2 mb-1"><span className="text-champagne">•</span><span>{line.replace(/^[-•]\s*/, '')}</span></div>
      }
      if (line.includes('**')) {
        const parts = line.split(/\*\*(.*?)\*\*/g)
        return (
          <p key={i} className="mb-2">
            {parts.map((p, j) => j % 2 === 1 ? <strong key={j} className="text-champagne font-semibold">{p}</strong> : p)}
          </p>
        )
      }
      if (line.trim()) return <p key={i} className="mb-2 leading-relaxed">{line}</p>
      return <div key={i} className="h-1" />
    })
  }

  return (
    <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-10rem)]">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-6 shrink-0">
        <div>
          <h1 className="text-3xl font-bold text-ivory flex items-center gap-3">
            <Bot className="text-champagne" size={32} />
            AI Architect
          </h1>
          <p className="text-ivory/60 mt-1">Your personal AI-powered architecture & design assistant</p>
        </div>
        <button onClick={clearChat} className="flex items-center gap-2 text-sm text-ivory/50 hover:text-ivory border border-champagne/15 hover:border-champagne/30 px-4 py-2 rounded-full transition-colors">
          <Trash2 size={14} /> Clear Chat
        </button>
      </motion.div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
        {messages.map((msg, i) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-9 h-9 rounded-full shrink-0 flex items-center justify-center ${msg.role === 'assistant' ? 'bg-champagne/20' : 'bg-forest-green'}`}>
              {msg.role === 'assistant' ? <Sparkles size={16} className="text-champagne" /> : <MessageCircle size={16} className="text-ivory" />}
            </div>
            <div className={`max-w-[80%] rounded-2xl px-5 py-4 text-sm leading-relaxed ${
              msg.role === 'assistant'
                ? 'bg-glass border border-champagne/10 text-ivory/85 rounded-tl-sm'
                : 'bg-champagne/15 border border-champagne/20 text-ivory rounded-tr-sm'
            }`}>
              {msg.role === 'assistant' ? formatContent(msg.content) : msg.content}
              <div className="text-xs text-ivory/30 mt-2 text-right">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </motion.div>
        ))}

        {loading && (
          <div className="flex gap-3">
            <div className="w-9 h-9 rounded-full bg-champagne/20 shrink-0 flex items-center justify-center">
              <Sparkles size={16} className="text-champagne" />
            </div>
            <div className="bg-glass border border-champagne/10 rounded-2xl rounded-tl-sm px-5 py-4">
              <div className="flex gap-1.5">
                {[0, 1, 2].map(i => (
                  <motion.div key={i} className="w-2 h-2 rounded-full bg-champagne"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Suggested Questions */}
      {messages.length <= 1 && (
        <div className="shrink-0 mb-4">
          <p className="text-xs text-ivory/40 mb-3 uppercase tracking-widest">Suggested questions</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_QUESTIONS.map(q => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                className="text-xs text-ivory/60 bg-white/5 border border-champagne/10 hover:border-champagne/30 hover:text-ivory px-3 py-1.5 rounded-full transition-colors"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="shrink-0">
        <div className="flex gap-3 bg-glass border border-champagne/15 rounded-2xl p-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() } }}
            placeholder="Ask about interior design, architecture, Vastu, materials..."
            className="flex-1 bg-transparent text-ivory placeholder-ivory/30 px-3 py-2 focus:outline-none text-sm"
          />
          <button
            onClick={() => sendMessage()}
            disabled={!input.trim() || loading}
            className="bg-champagne text-deep-green p-3 rounded-xl hover:bg-champagne/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
          >
            <Send size={18} />
          </button>
        </div>
        <p className="text-xs text-ivory/30 mt-2 text-center">
          AI Architect · Powered by Gemini · Connect backend for real responses
        </p>
      </div>
    </div>
  )
}

function generateDemoReply(input: string): string {
  const q = input.toLowerCase()
  if (q.includes('vastu') || q.includes('entrance') || q.includes('north') || q.includes('east')) {
    return `**Vastu Guidance for Your Home** 🧭

According to Vastu Shastra (traditional Indian architecture):

**Main Entrance:**
- The most auspicious directions are **North, North-East, or East**
- Ensure the entrance is well-lit and clutter-free
- Place a threshold/doorstep (sill) at the entrance
- Avoid placing shoes or dustbins directly at the main door

**Key Room Directions:**
- **Kitchen:** South-East (fire element zone) ✓
- **Master Bedroom:** South-West for stability
- **Prayer Room:** North-East — the highest energy corner
- **Bathroom:** West or North-West

*Remember: Vastu is traditional Indian architectural wisdom. While many find it meaningful, it is not scientifically proven. Adapt guidelines to suit your practical needs and local building requirements.*`
  }
  if (q.includes('floor') || q.includes('flooring')) {
    return `**Flooring Selection Guide** 🏠

Here are the top flooring recommendations based on modern design principles:

**For Living Areas:**
- **Engineered Oak** (wide plank, 120-180mm): Warmth + durability + stability
- **Polished Concrete:** Industrial-modern aesthetic, radiant heat compatible
- **Luxury Vinyl Plank (LVP):** Budget-friendly, 100% waterproof, realistic wood look

**For Bedrooms:**
- **Solid Hardwood:** Timeless, adds property value
- **Carpet (wool blend):** Warm underfoot, acoustic benefits
- **Cork:** Sustainable, soft, natural insulator

**For Kitchens & Bathrooms:**
- **Large-format porcelain tiles** (600x600mm+): Easy to clean, grout lines fewer
- **Terrazzo:** Luxury statement, extremely durable
- **Textured stone-look ceramic:** Slip-resistant, premium appearance

**Pro Tip:** Run flooring continuously across open-plan areas for a unified, spacious feel. Avoid multiple small patterns.`
  }
  if (q.includes('light') || q.includes('natural') || q.includes('window')) {
    return `**Maximizing Natural Light** ☀️

Strategic approaches to flood your home with beautiful natural light:

**Architectural Solutions:**
- Install **skylights or roof lights** — they bring in 3x more light than side windows
- Use **floor-to-ceiling glazing** where structurally possible
- Consider **transom windows** above doors for extra light flow

**Interior Design Tricks:**
- **Mirror placement:** Position large mirrors opposite or at 45° to windows
- **Light paint colors:** Whites, creams, pale greys bounce light effectively
- **Glossy surfaces:** High-sheen floors and surfaces reflect light upward
- **Glass internal doors:** Allow borrowed light to pass between rooms

**Window Treatments:**
- Choose **sheer linen or cotton curtains** — filter not block light
- Install curtain rods wider than the window frame (extend 15-20cm each side)
- Avoid heavy, dark drapes in light-limited rooms

**Furniture Arrangement:**
- Keep windowsills clear — no plants or objects blocking light path
- Use **low-profile furniture** that doesn't interrupt sightlines to windows`
  }
  return `**Design Recommendation** ✨

Great question! Here's my professional architectural advice:

Based on current design trends and best practices, I recommend approaching this with a **holistic design strategy** that considers:

1. **Functionality first** — the space must work for how you live
2. **Proportion and scale** — furniture and architectural elements should be in harmony
3. **Material story** — choose 3-4 complementary materials and repeat them throughout
4. **Lighting layers** — ambient, task, and accent lighting working together
5. **Personal expression** — incorporate 2-3 meaningful personal elements

For a personalized analysis of your specific situation, please describe your space in more detail — dimensions, orientation (which direction does it face?), current challenges, and your lifestyle preferences.

Connect the backend with a **GEMINI_API_KEY** for full AI-powered, contextually aware responses to your design questions.`
}
