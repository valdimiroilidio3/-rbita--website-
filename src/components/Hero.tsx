import { useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ArrowDown } from 'lucide-react'

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { amount: 0.15 })
  const prefersReducedMotion = useReducedMotion()
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || window.innerWidth < 1024) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: nx * 14, y: ny * 14 })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
  }

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen pt-24 sm:pt-28 pb-12 overflow-hidden flex flex-col justify-between bg-[#050505] border-b border-white/10"
    >
      {/* Restrained atmospheric acid-green & white lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-[-8%] w-[520px] h-[520px] rounded-full bg-[#B9FF00]/[0.08] blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-10%] w-[420px] h-[320px] rounded-full bg-white/[0.03] blur-[130px]"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 relative z-20">
            {/* Compact Eyebrow */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex items-center gap-3 text-[11px] sm:text-xs font-mono uppercase tracking-[0.18em] text-[#F5F5F5]/65 mb-6"
            >
              <span className="w-6 h-px bg-[#B9FF00]" />
              <span>ESTÚDIO DIGITAL / UI/UX / WEB / PERFORMANCE</span>
            </motion.div>

            {/* Oversized Editorial Headline */}
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display font-bold tracking-tightest text-[#F5F5F5] leading-[0.94] uppercase"
              style={{ fontSize: 'clamp(2.4rem, 5.8vw, 5.1rem)' }}
            >
              DESIGN,
              <br />
              TECNOLOGIA E
              <br />
              <span className="text-[#B9FF00]">ESTRATÉGIA</span> DIGITAL
            </motion.h1>

            {/* Supporting Copy */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-6 sm:mt-7 text-base sm:text-lg text-[#F5F5F5]/70 leading-relaxed max-w-xl"
            >
              Criamos experiências digitais que unem design, tecnologia e
              estratégia para marcas com ambição.
            </motion.p>

            {/* Functional CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#contacto"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-[#B9FF00] text-[#050505] font-semibold text-sm tracking-tight hover:bg-[#c8ff33] transition-all hover:translate-y-[-1px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
              >
                Iniciar um projeto
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm border border-white/20 bg-white/[0.02] text-[#F5F5F5] font-medium text-sm hover:border-[#B9FF00]/60 hover:text-[#B9FF00] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9FF00]"
              >
                Explorar projetos
              </a>
            </motion.div>
          </div>

          {/* Right Sculptural Orbital Visual */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              style={{
                transform: prefersReducedMotion
                  ? undefined
                  : `translate3d(${tilt.x}px, ${tilt.y}px, 0)`,
                transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="relative w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[480px] aspect-square flex items-center justify-center"
            >
              {/* Thin Orbital Trajectory SVG */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 400"
                className={`absolute inset-0 w-full h-full pointer-events-none ${
                  isInView && !prefersReducedMotion ? 'animate-[spin_42s_linear_infinite]' : ''
                }`}
              >
                <ellipse
                  cx="200"
                  cy="200"
                  rx="185"
                  ry="74"
                  transform="rotate(-22 200 200)"
                  fill="none"
                  stroke="#B9FF00"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                />
                <circle cx="362" cy="134" r="3" fill="#B9FF00" />
              </svg>

              {/* Technical Coordinate Marks */}
              <span
                aria-hidden="true"
                className="hidden sm:block absolute top-6 left-4 text-[10px] font-mono text-[#F5F5F5]/40 tracking-widest"
              >
                + 40.2033° N
              </span>
              <span
                aria-hidden="true"
                className="hidden sm:block absolute bottom-8 right-4 text-[10px] font-mono text-[#F5F5F5]/40 tracking-widest"
              >
                08.4103° W +
              </span>

              {/* Sculptural Obsidian Monolith */}
              <img
                src="/orbital-rock.png"
                alt="Objeto orbital escultural da ORBITA®"
                width={480}
                height={480}
                loading="eager"
                decoding="async"
                className="relative z-10 w-[82%] h-[82%] object-contain mix-blend-lighten select-none pointer-events-none"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Technical Bar */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full relative z-10 pt-8 flex items-center justify-between text-[11px] font-mono text-[#F5F5F5]/45">
        <a
          href="#estudio"
          aria-label="Descer para apresentação do estúdio"
          className="inline-flex items-center gap-2 hover:text-[#B9FF00] transition-colors"
        >
          <span className="w-7 h-7 rounded-full border border-white/15 flex items-center justify-center">
            <ArrowDown className="w-3.5 h-3.5" />
          </span>
          <span className="hidden sm:inline">SCROLL PARA EXPLORAR</span>
        </a>

        <div className="flex items-center gap-4">
          <span>UI/UX · DESENVOLVIMENTO · PERFORMANCE</span>
          <span className="text-[#B9FF00]">01 / 05</span>
        </div>
      </div>
    </section>
  )
}
