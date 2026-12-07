import { motion } from 'framer-motion'
import { PROCESS_STEPS } from '../data/orbitaData'

export function Process() {
  return (
    <section id="processo" className="py-24 sm:py-32 bg-[#050505] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#B9FF00] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#B9FF00]" />
            <span>Processo</span>
          </div>
          <h2
            className="font-display font-bold tracking-tighter text-[#F5F5F5] leading-[1.02]"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)' }}
          >
            Da ideia ao lançamento, passo a passo.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#F5F5F5]/65">
            Uma equipa dedicada da primeira chamada ao dia de lançamento. Etapas
            claras, entregas visíveis, zero surpresas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group rounded-2xl border border-white/10 bg-[#0B0B0B] p-6 sm:p-7 hover:border-[#B9FF00]/45 transition-colors"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-mono text-[#B9FF00]">
                  {step.index}
                </span>
                <span className="w-6 h-px bg-white/15 group-hover:w-10 group-hover:bg-[#B9FF00] transition-all" />
              </div>
              <h3 className="font-display font-bold text-xl text-[#F5F5F5] mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-[#F5F5F5]/65 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
