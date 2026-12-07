import { motion } from 'framer-motion'
import { CheckCircle2, ShieldCheck, Zap, Compass, Code2 } from 'lucide-react'

const CARE_STATUS = [
  { label: 'Hosting', state: 'Live' },
  { label: 'Updates', state: 'Installed' },
  { label: 'Security', state: 'Protected' },
  { label: 'Backup', state: 'Completed' },
  { label: 'Performance', state: 'Optimized' },
]

const PILLARS = [
  {
    icon: Compass,
    title: 'Estratégia antes de pixels',
    description:
      'Cada secção existe para responder a uma objeção ou guiar uma ação. Sem decoração gratuita.',
  },
  {
    icon: Zap,
    title: 'Velocidade como funcionalidade',
    description:
      'Código leve, carregamento instantâneo e transições suaves que respeitam o dispositivo do utilizador.',
  },
  {
    icon: Code2,
    title: 'Design e Engenharia juntos',
    description:
      'Não há perda de qualidade entre o Figma e o browser. Quem desenha acompanha a implementação até ao fim.',
  },
  {
    icon: ShieldCheck,
    title: 'Continuidade pós-lançamento',
    description:
      'Lançar é apenas o início. Mantemos o teu produto seguro, rápido e atualizado.',
  },
]

export function Capabilities() {
  return (
    <section className="py-24 sm:py-32 bg-[#080808] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Pillars */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#B9FF00] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#B9FF00]" />
              <span>Diferenciação</span>
            </div>
            <h2
              className="font-display font-bold tracking-tighter text-[#F5F5F5] leading-[1.02] mb-10"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)' }}
            >
              Não desaparecemos depois do lançamento.
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className="rounded-2xl border border-white/10 bg-[#0B0B0B] p-5"
                  >
                    <Icon className="w-5 h-5 text-[#B9FF00] mb-3.5" />
                    <h3 className="font-display font-semibold text-base text-[#F5F5F5] mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#F5F5F5]/65 leading-relaxed">
                      {pillar.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Right: ATLAS-inspired Live System Status Board */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 rounded-3xl border border-white/15 bg-[#050505] p-6 sm:p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-mono text-[#B9FF00]">ORBITA CARE</span>
                <h3 className="font-display font-bold text-xl text-[#F5F5F5] mt-0.5">
                  Estado de Produção
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#B9FF00]/10 border border-[#B9FF00]/30 text-[11px] font-mono text-[#B9FF00]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B9FF00] animate-pulse" />
                ONLINE
              </span>
            </div>

            <div className="space-y-2.5">
              {CARE_STATUS.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between px-4 py-3 rounded-xl border border-white/[0.08] bg-[#0B0B0B]"
                >
                  <span className="text-sm font-medium text-[#F5F5F5]/85">
                    {item.label}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#B9FF00]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {item.state}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
