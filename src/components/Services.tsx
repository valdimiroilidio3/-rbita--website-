import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { SERVICES } from '../data/orbitaData'

export function Services() {
  const [activeId, setActiveId] = useState(SERVICES[0].id)
  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0]

  return (
    <section id="servicos" className="py-24 sm:py-32 bg-[#050505] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#B9FF00] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#B9FF00]" />
              <span>Serviços</span>
            </div>
            <h2
              className="font-display font-bold tracking-tighter text-[#F5F5F5] leading-[1.02]"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)' }}
            >
              Tudo o que precisas, num só estúdio.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#F5F5F5]/65 max-w-md">
            Da descoberta inicial ao suporte pós-lançamento. Cada disciplina
            trabalha em conjunto para evitar ruído e acelerar entregas.
          </p>
        </div>

        {/* Interactive Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Numbered Service Rows */}
          <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
            {SERVICES.map((service) => {
              const isActive = service.id === activeId
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  onMouseEnter={() => setActiveId(service.id)}
                  className={`w-full text-left py-5 px-4 sm:px-5 flex items-center justify-between gap-4 transition-colors ${
                    isActive ? 'bg-white/[0.04]' : 'hover:bg-white/[0.02]'
                  }`}
                >
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span
                      className={`text-xs font-mono transition-colors ${
                        isActive ? 'text-[#B9FF00]' : 'text-[#F5F5F5]/40'
                      }`}
                    >
                      {service.index}
                    </span>
                    <div>
                      <h3
                        className={`font-display font-semibold text-lg sm:text-xl transition-colors ${
                          isActive ? 'text-[#F5F5F5]' : 'text-[#F5F5F5]/75'
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p className="text-xs text-[#F5F5F5]/50 mt-0.5">
                        {service.subtitle}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 transition-all ${
                      isActive
                        ? 'text-[#B9FF00] translate-x-0.5 -translate-y-0.5'
                        : 'text-[#F5F5F5]/30'
                    }`}
                  />
                </button>
              )
            })}
          </div>

          {/* Right: Sticky Preview Card */}
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:col-span-5 lg:sticky lg:top-28 rounded-3xl border border-white/15 bg-[#0B0B0B] p-7 sm:p-9"
          >
            <div className="flex items-center justify-between text-xs font-mono text-[#B9FF00] mb-6">
              <span>SERVIÇO {activeService.index}</span>
              <span className="px-2.5 py-1 rounded-full bg-[#B9FF00]/10 border border-[#B9FF00]/30">
                {activeService.subtitle}
              </span>
            </div>

            <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F5F5F5] mb-4">
              {activeService.title}
            </h3>

            <p className="text-sm sm:text-base text-[#F5F5F5]/70 leading-relaxed mb-8">
              {activeService.description}
            </p>

            <div className="mb-8">
              <p className="text-xs font-mono uppercase tracking-widest text-[#F5F5F5]/45 mb-3">
                Entregáveis principais
              </p>
              <div className="flex flex-wrap gap-2">
                {activeService.deliverables.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono text-[#F5F5F5]/85"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <a
              href="#contacto"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#B9FF00] text-[#050505] text-sm font-semibold hover:bg-[#c8ff33] transition-colors"
            >
              Falar sobre {activeService.title}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
