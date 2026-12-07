import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Sparkles } from 'lucide-react'

const SHOWCASE_CARDS = [
  {
    tag: 'SaaS · 2026',
    title: 'Krono OS',
    metric: 'Design System + Web App',
    accent: true,
  },
  {
    tag: 'Clínica · 2025',
    title: 'Vela Med',
    metric: 'Marcação & SEO Técnico',
    accent: false,
  },
  {
    tag: 'AI Desk · 2025',
    title: 'Pulse Desk',
    metric: 'Triagem Automática 24/7',
    accent: false,
  },
  {
    tag: 'E-commerce · 2024',
    title: 'Mono Studio',
    metric: 'Direção de Arte Editorial',
    accent: true,
  },
]

const MARQUEE_ITEMS = [
  'Websites de Alta Conversão',
  'Aplicações SaaS',
  'Design Systems',
  'Dashboards & Produtos AI',
  'E-commerce Editorial',
  'SEO Técnico & Performance',
]

export function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const cardsY = useTransform(scrollYProgress, [0, 1], [0, -48])

  return (
    <section
      ref={containerRef}
      className="relative min-h-[92vh] pt-28 sm:pt-36 pb-16 overflow-hidden flex flex-col justify-between ghost-noise"
    >
      {/* Ambient GHOST glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-[#B9FF00]/[0.07] blur-[140px]"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full relative z-10">
        {/* Top Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-xs font-mono text-[#F5F5F5]/80 mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#B9FF00]" />
          <span>ESTÚDIO DE PRODUTO DIGITAL · COIMBRA & REMOTO</span>
        </motion.div>

        {/* Main Editorial Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="font-display font-bold tracking-tightest text-[#F5F5F5] leading-[0.95] max-w-5xl"
          style={{ fontSize: 'clamp(2.85rem, 7.2vw, 6.25rem)' }}
        >
          Da Ideia ao{' '}
          <span className="text-[#B9FF00] inline-block">Lançamento.</span>
        </motion.h1>

        {/* Subheadline + CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end"
        >
          <p className="lg:col-span-6 text-base sm:text-lg text-[#F5F5F5]/70 leading-relaxed max-w-xl">
            Desenhamos e construímos websites, aplicações web, SaaS e dashboards
            com direção de arte cinematográfica. Pensados para posicionar a tua
            marca e converter visitantes em clientes.
          </p>

          <div className="lg:col-span-6 flex flex-wrap items-center gap-3.5 lg:justify-end">
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#B9FF00] text-[#050505] font-semibold text-sm tracking-tight hover:bg-[#c8ff33] transition-all hover:scale-[1.02] active:scale-[0.99]"
            >
              Agendar chamada gratuita
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/15 bg-white/[0.03] text-[#F5F5F5] font-medium text-sm hover:border-white/35 hover:bg-white/[0.07] transition-colors"
            >
              Ver portefólio
            </a>
          </div>
        </motion.div>

        {/* ATLAS-inspired Floating Showcase Strip */}
        <motion.div
          style={{ y: cardsY }}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {SHOWCASE_CARDS.map((card, idx) => (
            <a
              key={card.title}
              href="#portfolio"
              className="group relative rounded-2xl border border-white/10 bg-[#0B0B0B]/90 p-5 overflow-hidden hover:border-[#B9FF00]/50 transition-all duration-300"
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-[#F5F5F5]/50 mb-8">
                <span>{card.tag}</span>
                <span
                  className={`w-2 h-2 rounded-full ${
                    card.accent ? 'bg-[#B9FF00]' : 'bg-white/30'
                  }`}
                />
              </div>

              {/* Abstract UI preview frame */}
              <div className="h-24 rounded-xl border border-white/[0.07] bg-gradient-to-br from-white/[0.05] to-transparent p-3 mb-4 flex flex-col justify-between group-hover:border-[#B9FF00]/25 transition-colors">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                  <span className="w-8 h-1 rounded-full bg-white/10 ml-auto" />
                </div>
                <div className="space-y-1.5">
                  <div
                    className={`h-2 rounded-full ${
                      idx % 2 === 0 ? 'w-3/4 bg-[#B9FF00]/40' : 'w-2/3 bg-white/20'
                    }`}
                  />
                  <div className="h-1.5 w-1/2 rounded-full bg-white/10" />
                </div>
              </div>

              <div className="flex items-end justify-between">
                <div>
                  <h2 className="font-display font-semibold text-base text-[#F5F5F5] group-hover:text-[#B9FF00] transition-colors">
                    {card.title}
                  </h2>
                  <p className="text-xs text-[#F5F5F5]/55 mt-0.5">{card.metric}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#F5F5F5]/40 group-hover:text-[#B9FF00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </a>
          ))}
        </motion.div>
      </div>

      {/* Bottom Marquee */}
      <div className="mt-16 border-y border-white/10 bg-[#080808] py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 text-xs font-mono uppercase tracking-widest text-[#F5F5F5]/55">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-[#B9FF00]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
