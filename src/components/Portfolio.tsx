import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, X, Layers } from 'lucide-react'
import { PROJECTS, type Project } from '../data/orbitaData'

export function Portfolio() {
  const [selected, setSelected] = useState<Project | null>(null)

  return (
    <section id="portfolio" className="py-24 sm:py-32 bg-[#050505] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#B9FF00] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#B9FF00]" />
              <span>Trabalho Selecionado</span>
            </div>
            <h2
              className="font-display font-bold tracking-tighter text-[#F5F5F5] leading-[1.02]"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)' }}
            >
              Produtos reais. Direção de arte própria.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#F5F5F5]/65 max-w-md">
            Explorações e sistemas digitais desenhados com foco em clareza,
            velocidade e conversão. Clica em qualquer projeto para ver o
            contexto e a arquitetura.
          </p>
        </div>

        {/* Wide Editorial Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              onClick={() => setSelected(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setSelected(project)
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Ver caso de estudo ${project.title}`}
              className="group cursor-pointer rounded-3xl border border-white/10 bg-[#0B0B0B] p-6 sm:p-7 hover:border-[#B9FF00]/50 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9FF00]"
            >
              {/* Multi-frame visual preview inspired by ATLAS */}
              <div className="grid grid-cols-3 gap-2.5 mb-6">
                {project.surfaces.map((surface, sIdx) => (
                  <div
                    key={surface}
                    className={`h-32 sm:h-40 rounded-2xl border border-white/[0.08] p-3 flex flex-col justify-between transition-transform duration-300 group-hover:scale-[1.01] ${
                      sIdx === 0
                        ? 'bg-gradient-to-br from-[#161616] to-[#0B0B0B]'
                        : sIdx === 1
                        ? 'bg-gradient-to-br from-[#B9FF00]/[0.08] to-[#0B0B0B]'
                        : 'bg-[#101010]'
                    }`}
                  >
                    <span className="text-[10px] font-mono text-[#F5F5F5]/40">
                      0{sIdx + 1}
                    </span>
                    <span className="text-[11px] font-medium text-[#F5F5F5]/80 leading-snug">
                      {surface}
                    </span>
                  </div>
                ))}
              </div>

              {/* Meta & Title */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5 text-xs font-mono text-[#F5F5F5]/50 mb-2">
                    <span className="text-[#B9FF00]">{project.index}</span>
                    <span>·</span>
                    <span>{project.category}</span>
                    <span>·</span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="font-display font-bold text-2xl text-[#F5F5F5] group-hover:text-[#B9FF00] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#F5F5F5]/65 mt-1.5 line-clamp-2">
                    {project.subtitle}
                  </p>
                </div>

                <span className="shrink-0 w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#F5F5F5]/70 group-hover:bg-[#B9FF00] group-hover:text-[#050505] group-hover:border-[#B9FF00] transition-all">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              {/* Stack pills */}
              <div className="mt-5 pt-4 border-t border-white/[0.07] flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.06] text-[11px] font-mono text-[#F5F5F5]/65"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl border border-white/15 bg-[#0B0B0B] p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs font-mono text-[#B9FF00]">
                    {selected.index} · {selected.category} · {selected.year}
                  </span>
                  <h3 className="font-display font-bold text-3xl text-[#F5F5F5] mt-1">
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Fechar detalhes do projeto"
                  className="p-2 rounded-full border border-white/15 text-[#F5F5F5]/70 hover:text-[#F5F5F5] hover:border-white/40 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-5 text-sm sm:text-base text-[#F5F5F5]/75 leading-relaxed">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-[#F5F5F5]/45 mb-1.5">
                    Contexto
                  </h4>
                  <p>{selected.context}</p>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-[#F5F5F5]/45 mb-1.5">
                    Contribuição ORBITA®
                  </h4>
                  <p>{selected.contribution}</p>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-[#F5F5F5]/45 mb-2 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#B9FF00]" />
                    Tecnologias
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selected.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono text-[#F5F5F5]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <a
                  href="#contacto"
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B9FF00] text-[#050505] text-sm font-semibold hover:bg-[#c8ff33] transition-colors"
                >
                  Quero algo semelhante
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="text-xs font-mono text-[#F5F5F5]/50 hover:text-[#F5F5F5]"
                >
                  Fechar [ESC]
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
