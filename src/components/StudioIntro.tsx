import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const WHAT_WE_BUILD = [
  'Websites',
  'Mobile Apps',
  'SaaS',
  'Dashboards',
  'E-commerce',
]

export function StudioIntro() {
  return (
    <section id="estudio" className="py-20 sm:py-28 border-b border-white/10 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#B9FF00] mb-5">
              <span className="w-2 h-2 rounded-full bg-[#B9FF00]" />
              <span>O Estúdio</span>
            </div>

            <h2
              className="font-display font-bold tracking-tighter text-[#F5F5F5] leading-[1.02]"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)' }}
            >
              Um estúdio. Um processo. Da ideia ao lançamento.
            </h2>

            <p className="mt-6 text-base sm:text-lg text-[#F5F5F5]/70 leading-relaxed max-w-2xl">
              Na ORBITA®, cada produto é desenhado para gerar resultados reais —
              não apenas para parecer bem num portefólio. Trabalhas diretamente
              com quem desenha e programa, da primeira chamada até ao dia de
              lançamento.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contacto"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#F5F5F5] text-[#050505] text-sm font-semibold hover:bg-[#B9FF00] transition-colors"
              >
                Iniciar conversa
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <span className="text-xs font-mono text-[#F5F5F5]/50">
                Resposta garantida em menos de 24h
              </span>
            </div>
          </motion.div>

          {/* Right Capabilities Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#0B0B0B] p-6 sm:p-8"
          >
            <p className="text-xs font-mono uppercase tracking-widest text-[#F5F5F5]/50 mb-5">
              O que construímos
            </p>
            <ul className="divide-y divide-white/10">
              {WHAT_WE_BUILD.map((item, idx) => (
                <li
                  key={item}
                  className="py-3.5 flex items-center justify-between text-base sm:text-lg font-display font-medium text-[#F5F5F5]"
                >
                  <span>{item}</span>
                  <span className="text-xs font-mono text-[#B9FF00]">
                    0{idx + 1}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
