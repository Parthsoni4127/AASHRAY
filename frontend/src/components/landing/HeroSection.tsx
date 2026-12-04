import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from 'framer-motion'
import { ArrowDown, ArrowRight, Box } from 'lucide-react'

interface WalkthroughChapter {
  id: string
  index: string
  image: string
  headlineTop: string
  headlineItalic: string
  caption: string
  label: string
}

const CHAPTERS: WalkthroughChapter[] = [
  {
    id: 'exterior',
    index: '01',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=85',
    headlineTop: 'AASHRAY',
    headlineItalic: 'Private architecture, reimagined by AI.',
    caption: 'Your Space. Your Style. Your Dream Home — visualized before a single stone is set.',
    label: 'Dusk Residence',
  },
  {
    id: 'form',
    index: '02',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=85',
    headlineTop: 'FROM NOTHING,',
    headlineItalic: 'a form.',
    caption: 'Raw spatial potential shaped into balanced proportions, cantilevered terraces, and warm daylight.',
    label: 'Architectural Massing',
  },
  {
    id: 'seam',
    index: '03',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=85',
    headlineTop: 'A SEAM',
    headlineItalic: 'of stone & glass.',
    caption: 'A quiet interplay of travertine, warm timber, and floor-to-ceiling openings facing nature.',
    label: 'Material Threshold',
  },
  {
    id: 'room',
    index: '04',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=85',
    headlineTop: 'A ROOM',
    headlineItalic: 'in silence.',
    caption: 'Step inside serene interiors composed with tailored lighting, bespoke furniture, and Vastu clarity.',
    label: 'Interior Sanctuary',
  },
  {
    id: 'live',
    index: '05',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=85',
    headlineTop: 'SEE IT',
    headlineItalic: 'before you build.',
    caption: 'Upload your room or home photo and generate your architectural concept in seconds.',
    label: 'AI Design Studio',
  },
]

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeChapter, setActiveChapter] = useState(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    restDelta: 0.001,
  })

  useMotionValueEvent(smoothProgress, 'change', (v) => {
    if (v < 0.18) setActiveChapter(0)
    else if (v < 0.38) setActiveChapter(1)
    else if (v < 0.6) setActiveChapter(2)
    else if (v < 0.82) setActiveChapter(3)
    else setActiveChapter(4)
  })

  // Chapter opacities & zoom-in "stepping inside" effect
  const op0 = useTransform(smoothProgress, [0, 0.14, 0.22], [1, 1, 0])
  const scale0 = useTransform(smoothProgress, [0, 0.22], [1, 1.14])

  const op1 = useTransform(smoothProgress, [0.14, 0.22, 0.36, 0.44], [0, 1, 1, 0])
  const scale1 = useTransform(smoothProgress, [0.14, 0.44], [1, 1.13])

  const op2 = useTransform(smoothProgress, [0.36, 0.44, 0.58, 0.66], [0, 1, 1, 0])
  const scale2 = useTransform(smoothProgress, [0.36, 0.66], [1, 1.13])

  const op3 = useTransform(smoothProgress, [0.58, 0.66, 0.8, 0.88], [0, 1, 1, 0])
  const scale3 = useTransform(smoothProgress, [0.58, 0.88], [1, 1.13])

  const op4 = useTransform(smoothProgress, [0.8, 0.88, 1], [0, 1, 1])
  const scale4 = useTransform(smoothProgress, [0.8, 1], [1, 1.1])

  const layerOpacities = [op0, op1, op2, op3, op4]
  const layerScales = [scale0, scale1, scale2, scale3, scale4]

  // Giant AASHRAY centerpiece parallax + fade as user steps inside
  const heroWordmarkY = useTransform(smoothProgress, [0, 0.2], [0, -45])
  const heroWordmarkScale = useTransform(smoothProgress, [0, 0.2], [1, 1.06])
  const progressBarScaleX = smoothProgress

  const jumpToChapter = (index: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const containerTop = window.scrollY + rect.top
    const scrollableHeight = containerRef.current.offsetHeight - window.innerHeight
    const targetProgress = index === 0 ? 0 : index * 0.23
    window.scrollTo({
      top: containerTop + scrollableHeight * targetProgress,
      behavior: 'smooth',
    })
  }

  return (
    <section id="hero" ref={containerRef} className="force-dark relative h-[420vh] bg-[#0B1714]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Stacked Architectural Crossfade + Zoom Layers */}
        {CHAPTERS.map((chapter, idx) => (
          <motion.div
            key={chapter.id}
            style={{ opacity: layerOpacities[idx], scale: layerScales[idx] }}
            className="absolute inset-0 will-change-transform"
          >
            <img
              src={chapter.image}
              alt={chapter.label}
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        ))}

        {/* Editorial Atmospheric Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/20 to-[#0B1714]/90 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1714]/70 via-transparent to-[#0B1714]/45 pointer-events-none" />

        {/* Architectural Grid Framing Hairlines */}
        <div className="absolute inset-x-5 sm:inset-x-10 lg:inset-x-14 top-20 bottom-14 border-x border-white/10 pointer-events-none" />

        {/* ================= CHAPTER 1: HUGE CENTERED "AASHRAY" WORDMARK ================= */}
        <motion.div
          style={{ opacity: op0, y: heroWordmarkY, scale: heroWordmarkScale }}
          className={`absolute inset-0 flex flex-col justify-between pt-28 pb-16 px-6 sm:px-12 lg:px-16 ${
            activeChapter === 0 ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          {/* Top micro-caption row */}
          <div className="max-w-[1440px] mx-auto w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-3"
            >
              <span className="w-6 h-px bg-champagne" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-ivory/80 font-medium">
                Residential Architecture &amp; Spatial Practice
              </span>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xs sm:text-sm text-ivory/75 max-w-xs sm:text-right leading-relaxed"
            >
              A residence conceived in calm proportions, warm timber, and intelligent light.
            </motion.p>
          </div>

          {/* Center Monumental "AASHRAY" Display Font */}
          <div className="max-w-[1440px] mx-auto w-full text-center my-auto py-4">
            <motion.div
              initial={{ opacity: 0, y: 32, letterSpacing: '0.14em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.08em' }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <h1 className="font-display font-extrabold uppercase text-ivory/95 leading-[0.92] text-5xl sm:text-7xl md:text-8xl lg:text-[6.75rem] xl:text-[7.5rem] tracking-[0.08em] drop-shadow-[0_14px_38px_rgba(0,0,0,0.45)] select-none">
                AASHRAY
              </h1>
              <div className="mt-4 sm:mt-5 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 px-2">
                <p className="font-editorial italic text-2xl sm:text-3xl lg:text-4xl text-champagne tracking-wide">
                  Your Space. Your Style. Your Dream Home.
                </p>
              </div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-ivory/60 font-medium mt-3">
                Scroll to enter the studio
              </p>
            </motion.div>
          </div>

          {/* Bottom Hero Actions */}
          <div className="max-w-[1440px] mx-auto w-full flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <Link to="/signup">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2.5 bg-champagne text-deep-green font-bold text-xs uppercase tracking-[0.2em] px-7 py-3.5 rounded-full hover:bg-ivory transition-colors shadow-xl shadow-black/30 cursor-pointer"
                >
                  Start Designing
                  <ArrowRight size={16} />
                </motion.button>
              </Link>
              <button
                type="button"
                onClick={() => jumpToChapter(1)}
                className="inline-flex items-center gap-2 border border-ivory/35 bg-black/25 backdrop-blur-md text-ivory text-xs uppercase tracking-[0.2em] font-semibold px-6 py-3.5 rounded-full hover:border-champagne hover:text-champagne transition-colors cursor-pointer"
              >
                Step Inside
                <ArrowDown size={15} />
              </button>
            </motion.div>

            {/* Disciplines Summary */}
            <div className="hidden md:flex items-center gap-8 text-right lg:pr-56">
              <div>
                <div className="font-display text-sm font-bold tracking-[0.18em] text-ivory uppercase">01 — Spatial</div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-ivory/55 mt-0.5">Interiors &amp; Facades</div>
              </div>
              <div className="h-7 w-px bg-ivory/20" />
              <div>
                <div className="font-display text-sm font-bold tracking-[0.18em] text-champagne uppercase">02 — Walkthrough</div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-ivory/55 mt-0.5">Real-Time 3D Studio</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ================= CHAPTERS 2-5: STEP-INSIDE EDITORIAL TITLES ================= */}
        {CHAPTERS.slice(1).map((chapter, idx) => {
          const chapterIdx = idx + 1
          return (
            <motion.div
              key={chapter.id}
              style={{ opacity: layerOpacities[chapterIdx] }}
              className={`absolute inset-0 flex flex-col justify-end pb-20 sm:pb-24 px-6 sm:px-12 lg:px-20 ${
                activeChapter === chapterIdx ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              <div className="max-w-4xl">
                <div className="inline-flex items-center gap-3 mb-3">
                  <span className="text-[11px] font-mono tracking-[0.25em] text-champagne">
                    [{chapter.index}]
                  </span>
                  <span className="h-px w-8 bg-champagne/60" />
                  <span className="text-[11px] uppercase tracking-[0.24em] text-ivory/75">
                    {chapter.label}
                  </span>
                </div>

                <h2 className="leading-[0.95]">
                  <span className="block font-display font-extrabold uppercase text-4xl sm:text-6xl lg:text-7xl text-ivory tracking-tight drop-shadow-lg">
                    {chapter.headlineTop}
                  </span>
                  <span className="block font-editorial italic text-4xl sm:text-6xl lg:text-7xl text-champagne mt-1 drop-shadow-lg">
                    {chapter.headlineItalic}
                  </span>
                </h2>

                <p className="text-sm sm:text-base text-ivory/80 max-w-md mt-4 leading-relaxed">
                  {chapter.caption}
                </p>

                {chapterIdx === 4 && (
                  <div className="flex flex-wrap items-center gap-3.5 mt-7">
                    <Link to="/signup">
                      <span className="inline-flex items-center gap-2 bg-champagne text-deep-green text-xs uppercase tracking-[0.2em] font-bold px-7 py-3.5 rounded-full hover:bg-ivory transition-colors shadow-lg">
                        Enter AI Studio
                        <ArrowRight size={15} />
                      </span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => document.getElementById('gestures')?.scrollIntoView({ behavior: 'smooth' })}
                      className="inline-flex items-center gap-2 border border-ivory/35 bg-black/30 backdrop-blur-md text-ivory text-xs uppercase tracking-[0.2em] font-semibold px-6 py-3.5 rounded-full hover:border-champagne hover:text-champagne transition-colors cursor-pointer"
                    >
                      <Box size={15} />
                      Explore 3D &amp; Spaces
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )
        })}

        {/* ================= FLOATING CIRCULAR SCROLL DIAL (RIGHT) ================= */}
        <button
          type="button"
          onClick={() =>
            activeChapter < 4
              ? jumpToChapter(activeChapter + 1)
              : document.getElementById('manifesto')?.scrollIntoView({ behavior: 'smooth' })
          }
          className="hidden sm:flex fixed sm:absolute right-6 lg:right-14 top-1/2 -translate-y-1/2 z-20 w-20 h-20 rounded-full items-center justify-center bg-black/30 backdrop-blur-md border border-white/20 hover:border-champagne transition-colors group cursor-pointer"
          aria-label="Advance walkthrough"
        >
          <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="37" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
            <motion.circle
              cx="40"
              cy="40"
              r="37"
              fill="none"
              stroke="#C5A46D"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ pathLength: smoothProgress }}
            />
          </svg>
          <div className="text-center">
            <div className="text-[9px] uppercase tracking-[0.22em] text-ivory/80 group-hover:text-champagne">
              {activeChapter < 4 ? 'Scroll' : 'Next'}
            </div>
            <ArrowDown size={13} className="mx-auto mt-1 text-champagne animate-bounce" />
          </div>
        </button>

        {/* ================= BOTTOM WALKTHROUGH PROGRESS HUD ================= */}
        <div className="absolute bottom-5 left-6 right-6 sm:left-12 sm:right-12 lg:left-16 lg:right-16 z-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-[11px] font-mono text-ivory/75">
            <span className="text-champagne font-semibold">0{activeChapter + 1}</span>
            <span className="text-ivory/35">/</span>
            <span>0{CHAPTERS.length}</span>
            <span className="hidden sm:inline uppercase tracking-[0.2em] text-ivory/55 ml-2">
              {CHAPTERS[activeChapter].label}
            </span>
          </div>

          <div className="flex-1 max-w-xs sm:max-w-md h-[2px] bg-white/15 overflow-hidden rounded-full">
            <motion.div
              style={{ scaleX: progressBarScaleX, originX: 0 }}
              className="h-full w-full bg-champagne"
            />
          </div>

          <div className="flex items-center gap-2">
            {CHAPTERS.map((c, i) => (
              <button
                key={c.id}
                type="button"
                onClick={() => jumpToChapter(i)}
                aria-label={`Jump to ${c.label}`}
                className="p-1 cursor-pointer"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    i === activeChapter ? 'w-6 bg-champagne' : 'w-1.5 bg-ivory/35 hover:bg-ivory/70'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
