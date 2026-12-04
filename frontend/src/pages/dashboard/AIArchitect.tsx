import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Send,
  Trash2,
  MessageCircle,
  Mic,
  MicOff,
  Globe,
  Volume2,
  VolumeX,
  CheckCircle2,
} from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import {
  ASSISTANT_LANGUAGES,
  processAssistantInput,
  speakText,
  stopSpeaking,
} from '../../services/voiceAssistantService'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  actionTaken?: string
  timestamp: Date
}

interface SpeechRecognitionInstance {
  lang: string
  continuous: boolean
  interimResults: boolean
  onresult: ((event: { results: { length: number; [index: number]: { isFinal: boolean; [index: number]: { transcript: string } } } }) => void) | null
  onerror: ((event: { error: string }) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}

const SUGGESTED_QUESTIONS = [
  'Open 3D Home Tour',
  'Bedroom ke curtains aur door kholo',
  'Kitchen animation dikhao',
  'TV panel marble karo & bedsheet gold karo',
  'Vastu tips for a new home main entrance',
  'How do I choose the right flooring?',
]

export default function AIArchitect() {
  const navigate = useNavigate()
  const { setTheme } = useTheme()

  const [languageCode, setLanguageCode] = useState('hi-IN')
  const [voiceReplyEnabled, setVoiceReplyEnabled] = useState(true)
  const [listening, setListening] = useState(false)
  const [liveTranscript, setLiveTranscript] = useState('')
  const [micError, setMicError] = useState('')
  const [messages, setMessages] = useState<Message[]>(() => [
    {
      id: '1',
      role: 'assistant',
      content: ASSISTANT_LANGUAGES[0].greeting,
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [sessionId] = useState(() => `session-${Math.random().toString(36).slice(2)}`)
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null)

  const currentLang = ASSISTANT_LANGUAGES.find((l) => l.code === languageCode) || ASSISTANT_LANGUAGES[0]

  const sendMessage = async (text?: string) => {
    const content = (text ?? input).trim()
    if (!content || loading) return

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMsg])
    if (!text) setInput('')
    setLoading(true)

    const result = await processAssistantInput(content, {
      navigate,
      setTheme,
      languageCode,
      sessionId,
    })

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString() + 'a',
        role: 'assistant',
        content: result.text,
        actionTaken: result.actionTaken,
        timestamp: new Date(),
      },
    ])
    setLoading(false)

    if (voiceReplyEnabled) {
      speakText(result.text, languageCode)
    }
  }

  const toggleVoiceMic = () => {
    setMicError('')
    if (listening) {
      recognitionRef.current?.stop()
      setListening(false)
      return
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance
    }
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition
    if (!SpeechRec) {
      setMicError('Voice recognition requires Chrome or Edge browser.')
      return
    }

    stopSpeaking()
    const recognition = new SpeechRec()
    recognition.lang = languageCode
    recognition.continuous = false
    recognition.interimResults = true
    recognitionRef.current = recognition

    let finalTranscript = ''

    recognition.onresult = (event) => {
      let interim = ''
      for (let i = 0; i < event.results.length; i++) {
        const res = event.results[i]
        const transcript = res[0]?.transcript || ''
        if (res.isFinal) finalTranscript += transcript + ' '
        else interim += transcript
      }
      setLiveTranscript((finalTranscript + interim).trim())
    }

    recognition.onerror = (err) => {
      setListening(false)
      setLiveTranscript('')
      if (err.error === 'not-allowed') setMicError('Microphone access denied.')
      else if (err.error !== 'no-speech') setMicError(`Voice error: ${err.error}`)
    }

    recognition.onend = () => {
      setListening(false)
      const spoken = finalTranscript.trim()
      setLiveTranscript('')
      if (spoken) void sendMessage(spoken)
    }

    try {
      setListening(true)
      recognition.start()
    } catch {
      setListening(false)
      setMicError('Unable to start microphone.')
    }
  }

  const clearChat = () => {
    stopSpeaking()
    setMessages([{ id: '1', role: 'assistant', content: currentLang.greeting, timestamp: new Date() }])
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
            {parts.map((p, j) => (j % 2 === 1 ? <strong key={j} className="text-champagne font-semibold">{p}</strong> : p))}
          </p>
        )
      }
      if (line.trim()) return <p key={i} className="mb-2 leading-relaxed">{line}</p>
      return <div key={i} className="h-1" />
    })
  }

  return (
    <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-10rem)]">
      {/* Header with Animated Architect Mascot & Language Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 shrink-0"
      >
        <div className="flex items-center gap-4">
          <motion.div
            animate={listening || loading ? { scale: [1, 1.07, 1], rotate: [-2, 2, -2] } : { y: [0, -4, 0] }}
            transition={{ duration: listening ? 0.9 : 2.6, repeat: Infinity }}
            className={`w-14 h-14 rounded-full overflow-hidden bg-ivory border-2 shrink-0 ${
              listening ? 'border-red-400 ring-4 ring-red-400/25' : 'border-champagne'
            }`}
          >
            <img
              src="/architect-mascot.jpg"
              alt="Aashray AI Architect"
              className="w-full h-full object-cover object-top scale-110"
            />
          </motion.div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-ivory">AI Architect · Voice &amp; Chat</h1>
            <p className="text-ivory/60 text-sm mt-0.5">Speak or type in any language to design &amp; control 3D rooms</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 bg-glass border border-champagne/20 rounded-full px-3 py-1.5">
            <Globe size={14} className="text-champagne" />
            <select
              value={languageCode}
              onChange={(e) => {
                setLanguageCode(e.target.value)
                const langObj = ASSISTANT_LANGUAGES.find((l) => l.code === e.target.value)
                if (langObj) {
                  setMessages((prev) => [
                    ...prev,
                    { id: `${Date.now()}-l`, role: 'assistant', content: langObj.greeting, timestamp: new Date() },
                  ])
                }
              }}
              className="bg-transparent text-xs text-ivory focus:outline-none cursor-pointer"
              aria-label="Select assistant language"
            >
              {ASSISTANT_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code} className="bg-deep-green text-ivory">
                  {l.nativeName} — {l.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => {
              if (voiceReplyEnabled) stopSpeaking()
              setVoiceReplyEnabled((v) => !v)
            }}
            className="p-2 text-ivory/70 hover:text-champagne border border-champagne/20 rounded-full transition-colors cursor-pointer"
            title={voiceReplyEnabled ? 'Mute voice replies' : 'Enable voice replies'}
          >
            {voiceReplyEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          <button
            type="button"
            onClick={clearChat}
            className="flex items-center gap-1.5 text-xs text-ivory/60 hover:text-ivory border border-champagne/15 hover:border-champagne/30 px-3.5 py-2 rounded-full transition-colors cursor-pointer"
          >
            <Trash2 size={13} /> Clear
          </button>
        </div>
      </motion.div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
        {messages.map((msg, i) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(i * 0.03, 0.2) }}
            className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            {msg.role === 'assistant' ? (
              <div className="w-9 h-9 rounded-full overflow-hidden bg-ivory border border-champagne shrink-0">
                <img
                  src="/architect-mascot.jpg"
                  alt="Mascot"
                  className="w-full h-full object-cover object-top scale-110"
                />
              </div>
            ) : (
              <div className="w-9 h-9 rounded-full shrink-0 flex items-center justify-center bg-forest-green border border-champagne/20">
                <MessageCircle size={16} className="text-ivory" />
              </div>
            )}

            <div
              className={`max-w-[80%] rounded-2xl px-5 py-4 text-sm leading-relaxed ${
                msg.role === 'assistant'
                  ? 'bg-glass border border-champagne/10 text-ivory/85 rounded-tl-sm'
                  : 'bg-champagne/15 border border-champagne/20 text-ivory rounded-tr-sm'
              }`}
            >
              {msg.actionTaken && (
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 mb-2">
                  <CheckCircle2 size={13} />
                  {msg.actionTaken}
                </div>
              )}
              {msg.role === 'assistant' ? formatContent(msg.content) : msg.content}
              <div className="text-xs text-ivory/30 mt-2 text-right">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </motion.div>
        ))}

        {loading && (
          <div className="flex gap-3">
            <div className="w-9 h-9 rounded-full overflow-hidden bg-ivory border border-champagne shrink-0">
              <img src="/architect-mascot.jpg" alt="Mascot" className="w-full h-full object-cover object-top scale-110" />
            </div>
            <div className="bg-glass border border-champagne/10 rounded-2xl rounded-tl-sm px-5 py-4">
              <div className="flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 rounded-full bg-champagne"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Suggested Voice & Chat Commands */}
      {messages.length <= 2 && (
        <div className="shrink-0 mb-3">
          <p className="text-xs text-ivory/40 mb-2 uppercase tracking-widest">Suggested voice &amp; chat commands</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => void sendMessage(q)}
                className="text-xs text-ivory/70 bg-white/5 border border-champagne/15 hover:border-champagne/40 hover:text-champagne px-3 py-1.5 rounded-full transition-colors cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Live Voice Banner */}
      {listening && (
        <div className="mb-2 px-4 py-2 rounded-xl bg-red-500/15 border border-red-400/30 flex items-center gap-2 text-xs text-ivory shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
          <span>{liveTranscript || `Listening in ${currentLang.nativeName}... Speak your requirement`}</span>
        </div>
      )}
      {micError && (
        <div className="mb-2 px-4 py-1.5 rounded-xl bg-amber-500/15 text-xs text-amber-300 shrink-0">
          {micError}
        </div>
      )}

      {/* Input + Voice Mic */}
      <div className="shrink-0">
        <div className="flex gap-2.5 bg-glass border border-champagne/15 rounded-2xl p-2">
          <button
            type="button"
            onClick={toggleVoiceMic}
            className={`p-3 rounded-xl border transition-all shrink-0 cursor-pointer ${
              listening
                ? 'bg-red-500 border-red-400 text-white animate-pulse'
                : 'bg-champagne/15 border-champagne/30 text-champagne hover:bg-champagne hover:text-deep-green'
            }`}
            title="Speak in selected language"
            aria-label="Toggle voice recognition"
          >
            {listening ? <MicOff size={18} /> : <Mic size={18} />}
          </button>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                void sendMessage()
              }
            }}
            placeholder={currentLang.micPlaceholder}
            className="flex-1 bg-transparent text-ivory placeholder-ivory/35 px-2 py-2 focus:outline-none text-sm"
          />

          <button
            type="button"
            onClick={() => void sendMessage()}
            disabled={!input.trim() || loading}
            className="bg-champagne text-deep-green p-3 rounded-xl hover:bg-champagne/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0 cursor-pointer"
          >
            <Send size={18} />
          </button>
        </div>
        <p className="text-xs text-ivory/35 mt-2 text-center">
          Supports 16+ Indian &amp; global languages via Web Speech API · Connect backend GEMINI_API_KEY for full LLM answers
        </p>
      </div>
    </div>
  )
}
