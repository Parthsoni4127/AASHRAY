import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Mic,
  MicOff,
  Send,
  X,
  Volume2,
  VolumeX,
  Globe,
  Sparkles,
  CheckCircle2,
  MessageSquare,
} from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import {
  ASSISTANT_LANGUAGES,
  processAssistantInput,
  speakText,
  stopSpeaking,
} from '../../services/voiceAssistantService'

interface ChatBubble {
  id: string
  role: 'user' | 'assistant'
  content: string
  actionTaken?: string
}

interface SpeechRecognitionInstance {
  lang: string
  continuous: boolean
  interimResults: boolean
  onresult: ((event: SpeechRecognitionResultEventLike) => void) | null
  onerror: ((event: { error: string }) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}

interface SpeechRecognitionResultEventLike {
  results: {
    length: number
    [index: number]: {
      isFinal: boolean
      [index: number]: { transcript: string }
    }
  }
}

const QUICK_VOICE_CHIPS = [
  'Open 3D Home Tour',
  'Bedroom kholo & curtains open',
  'Kitchen animation dikhao',
  'TV panel marble karo',
  'Bedsheet gold karo',
  'Light mode on karo',
]

export default function FloatingArchitectAssistant() {
  const navigate = useNavigate()
  const { setTheme } = useTheme()

  const [open, setOpen] = useState(false)
  const [showGreetingTip, setShowGreetingTip] = useState(true)
  const [languageCode, setLanguageCode] = useState('hi-IN')
  const [voiceReplyEnabled, setVoiceReplyEnabled] = useState(true)
  const [listening, setListening] = useState(false)
  const [liveTranscript, setLiveTranscript] = useState('')
  const [micError, setMicError] = useState('')
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [sessionId] = useState(() => `voice-${Math.random().toString(36).slice(2)}`)

  const currentLang = ASSISTANT_LANGUAGES.find((l) => l.code === languageCode) || ASSISTANT_LANGUAGES[0]

  const [messages, setMessages] = useState<ChatBubble[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: ASSISTANT_LANGUAGES[0].greeting,
    },
  ])

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null)
  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading, open])

  useEffect(() => {
    const timer = setTimeout(() => setShowGreetingTip(false), 12000)
    return () => clearTimeout(timer)
  }, [])

  const handleLanguageChange = (code: string) => {
    setLanguageCode(code)
    const langObj = ASSISTANT_LANGUAGES.find((l) => l.code === code)
    if (langObj) {
      setMessages((prev) => [
        ...prev,
        { id: `${Date.now()}-lang`, role: 'assistant', content: langObj.greeting },
      ])
    }
  }

  const handleSend = async (overrideText?: string) => {
    const text = (overrideText ?? input).trim()
    if (!text || loading) return

    setMessages((prev) => [...prev, { id: `${Date.now()}-u`, role: 'user', content: text }])
    if (!overrideText) setInput('')
    setLoading(true)

    const result = await processAssistantInput(text, {
      navigate,
      setTheme,
      languageCode,
      sessionId,
    })

    setMessages((prev) => [
      ...prev,
      {
        id: `${Date.now()}-a`,
        role: 'assistant',
        content: result.text,
        actionTaken: result.actionTaken,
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

    recognition.onresult = (event: SpeechRecognitionResultEventLike) => {
      let interim = ''
      for (let i = 0; i < event.results.length; i++) {
        const res = event.results[i]
        const transcript = res[0]?.transcript || ''
        if (res.isFinal) {
          finalTranscript += transcript + ' '
        } else {
          interim += transcript
        }
      }
      setLiveTranscript((finalTranscript + interim).trim())
    }

    recognition.onerror = (err) => {
      setListening(false)
      setLiveTranscript('')
      if (err.error === 'not-allowed') {
        setMicError('Microphone permission denied. Please allow mic access.')
      } else if (err.error !== 'no-speech') {
        setMicError(`Voice input error: ${err.error}`)
      }
    }

    recognition.onend = () => {
      setListening(false)
      const spoken = finalTranscript.trim()
      setLiveTranscript('')
      if (spoken) {
        void handleSend(spoken)
      }
    }

    try {
      setListening(true)
      setLiveTranscript('')
      recognition.start()
    } catch {
      setListening(false)
      setMicError('Unable to start microphone.')
    }
  }

  return (
    <>
      {/* Floating Mascot Button (Bottom-Right) */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5">
        {/* Welcome Speech Bubble */}
        <AnimatePresence>
          {!open && showGreetingTip && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.92 }}
              className="max-w-[250px] bg-deep-green/95 backdrop-blur-xl border border-champagne/40 rounded-2xl rounded-br-sm px-4 py-3 shadow-2xl text-xs text-ivory relative"
            >
              <button
                type="button"
                onClick={() => setShowGreetingTip(false)}
                className="absolute top-1.5 right-2 text-ivory/40 hover:text-ivory cursor-pointer"
                aria-label="Dismiss tip"
              >
                <X size={12} />
              </button>
              <p className="font-semibold text-champagne mb-0.5 flex items-center gap-1">
                <Sparkles size={12} /> AI Architect Assistant
              </p>
              <p className="text-ivory/80 leading-relaxed">
                Bolkar ya likhkar apne ghar ka 3D design karwayein — Hindi, Gujarati, English &amp; all languages!
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Animated Cartoon Architect Mascot Button */}
        {!open && (
          <motion.button
            type="button"
            onClick={() => {
              setOpen(true)
              setShowGreetingTip(false)
            }}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            className="relative group flex items-center gap-3 bg-deep-green/95 backdrop-blur-xl border-2 border-champagne rounded-full p-1.5 pr-4 shadow-2xl shadow-black/50 cursor-pointer"
            aria-label="Open Aashray AI Voice Assistant"
          >
            {/* Pulsing Halo */}
            <span className="absolute -inset-1 rounded-full bg-champagne/25 blur-md opacity-70 group-hover:opacity-100 transition-opacity pointer-events-none" />

            <div className="relative w-14 h-14 rounded-full overflow-hidden bg-ivory border-2 border-champagne shrink-0">
              <img
                src="/architect-mascot.jpg"
                alt="Aashray AI Architect Mascot"
                className="w-full h-full object-cover object-top scale-110"
              />
            </div>

            <div className="relative text-left">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-bold text-ivory tracking-wide">AI Architect</span>
              </div>
              <div className="text-[11px] text-champagne flex items-center gap-1 mt-0.5">
                <Mic size={11} />
                Voice &amp; Chat
              </div>
            </div>
          </motion.button>
        )}
      </div>

      {/* Expanded Chatbot & Voice Command Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] sm:w-[410px] h-[590px] max-h-[85vh] bg-deep-green/98 backdrop-blur-2xl border border-champagne/30 rounded-3xl shadow-2xl shadow-black/60 flex flex-col overflow-hidden"
          >
            {/* Header with Animated Cartoon Architect */}
            <div className="p-4 bg-gradient-to-r from-forest-green to-deep-green border-b border-champagne/20 flex items-center justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <motion.div
                  animate={listening || loading ? { scale: [1, 1.07, 1], rotate: [-2, 2, -2] } : { y: [0, -2, 0] }}
                  transition={{ duration: listening ? 0.9 : 2.6, repeat: Infinity }}
                  className={`relative w-12 h-12 rounded-full overflow-hidden bg-ivory border-2 shrink-0 ${
                    listening ? 'border-red-400 ring-4 ring-red-400/25' : 'border-champagne'
                  }`}
                >
                  <img
                    src="/architect-mascot.jpg"
                    alt="AI Architect"
                    className="w-full h-full object-cover object-top scale-110"
                  />
                </motion.div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-ivory flex items-center gap-1.5 truncate">
                    Aashray AI Architect
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                  </div>
                  <div className="text-[11px] text-champagne truncate">
                    {listening ? 'Listening...' : 'All Languages · Voice + Chat'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    if (voiceReplyEnabled) stopSpeaking()
                    setVoiceReplyEnabled((v) => !v)
                  }}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-ivory/75 hover:text-champagne transition-colors cursor-pointer"
                  title={voiceReplyEnabled ? 'Mute voice replies' : 'Unmute voice replies'}
                >
                  {voiceReplyEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    stopSpeaking()
                    setOpen(false)
                  }}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-ivory/75 hover:text-ivory transition-colors cursor-pointer"
                  aria-label="Close assistant"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Language Selector Bar */}
            <div className="px-4 py-2 bg-black/20 border-b border-champagne/10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[11px] text-ivory/65">
                <Globe size={13} className="text-champagne shrink-0" />
                <span>Language:</span>
              </div>
              <select
                value={languageCode}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="flex-1 max-w-[230px] bg-white/10 border border-champagne/25 rounded-lg px-2.5 py-1 text-xs text-ivory focus:outline-none focus:border-champagne cursor-pointer"
                aria-label="Select voice and chat language"
              >
                {ASSISTANT_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code} className="bg-deep-green text-ivory">
                    {lang.nativeName} — {lang.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  {msg.role === 'assistant' && (
                    <div className="w-7 h-7 rounded-full overflow-hidden bg-ivory border border-champagne shrink-0 mt-1">
                      <img
                        src="/architect-mascot.jpg"
                        alt="Mascot"
                        className="w-full h-full object-cover object-top scale-110"
                      />
                    </div>
                  )}
                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      msg.role === 'assistant'
                        ? 'bg-glass border border-champagne/15 text-ivory/90 rounded-tl-sm'
                        : 'bg-champagne text-deep-green font-medium rounded-tr-sm'
                    }`}
                  >
                    {msg.actionTaken && (
                      <div className="flex items-center gap-1 text-[10px] font-semibold text-emerald-400 mb-1">
                        <CheckCircle2 size={11} />
                        {msg.actionTaken}
                      </div>
                    )}
                    <p className="whitespace-pre-line">{msg.content.replace(/\*\*/g, '')}</p>
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-2 text-xs text-ivory/60 pl-9">
                  <span className="w-2 h-2 rounded-full bg-champagne animate-bounce" />
                  <span>Thinking...</span>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Quick Voice Command Suggestions */}
            <div className="px-3 py-2 border-t border-champagne/10 flex gap-1.5 overflow-x-auto no-scrollbar">
              {QUICK_VOICE_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => void handleSend(chip)}
                  className="shrink-0 text-[11px] px-2.5 py-1 rounded-full bg-white/5 hover:bg-champagne/20 border border-champagne/20 text-ivory/80 hover:text-champagne transition-colors cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Live Voice Listening Banner */}
            {listening && (
              <div className="px-4 py-2 bg-red-500/15 border-t border-red-400/30 flex items-center gap-2 text-xs text-ivory">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping shrink-0" />
                <span className="truncate">
                  {liveTranscript || `Listening in ${currentLang.nativeName}... Speak now`}
                </span>
              </div>
            )}

            {micError && (
              <div className="px-4 py-1.5 bg-amber-500/15 text-[11px] text-amber-300 border-t border-amber-400/20">
                {micError}
              </div>
            )}

            {/* Input + Voice Mic Bar */}
            <div className="p-3 bg-black/25 border-t border-champagne/15 flex items-center gap-2">
              <button
                type="button"
                onClick={toggleVoiceMic}
                className={`p-2.5 rounded-xl border transition-all shrink-0 cursor-pointer ${
                  listening
                    ? 'bg-red-500 border-red-400 text-white animate-pulse'
                    : 'bg-champagne/15 border-champagne/35 text-champagne hover:bg-champagne hover:text-deep-green'
                }`}
                title="Speak voice command"
                aria-label="Toggle voice input"
              >
                {listening ? <MicOff size={17} /> : <Mic size={17} />}
              </button>

              <div className="flex-1 flex items-center bg-white/5 border border-champagne/15 rounded-xl px-3 py-1.5">
                <MessageSquare size={14} className="text-ivory/35 mr-2 shrink-0 hidden sm:block" />
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      void handleSend()
                    }
                  }}
                  placeholder={currentLang.micPlaceholder}
                  className="w-full bg-transparent text-xs text-ivory placeholder-ivory/35 focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => void handleSend()}
                disabled={!input.trim() || loading}
                className="p-2.5 rounded-xl bg-champagne text-deep-green hover:bg-champagne/90 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0 cursor-pointer"
                aria-label="Send message"
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
