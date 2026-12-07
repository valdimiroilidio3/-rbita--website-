import { motion } from 'framer-motion'
import { Check, ArrowUpRight } from 'lucide-react'
import { PACKAGES } from '../data/orbitaData'

export function Pricing() {
  return (
    <section id="pacotes" className="py-24 sm:py-32 bg-[#080808] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#B9FF00] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#B9FF00]" />
              <span>Investimento</span>
            </div>
            <h2
              className="font-display font-bold tracking-tighter text-[#F5F5F5] leading-[1.02]"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)' }}
            >
              Pacotes claros. Sem surpresas.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#F5F5F5]/65 max-w-md">
            Valores base transparentes. Após a chamada de descoberta,
            entregamos uma proposta fechada com prazo e entregáveis definidos.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className={`rounded-3xl p-7 sm:p-8 flex flex-col justify-between border ${
                pkg.highlighted
                  ? 'border-[#B9FF00]/60 bg-[#0D0F08]'
                  : 'border-white/10 bg-[#0B0B0B]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span
                    className={`text-xs font-mono px-3 py-1 rounded-full border ${
                      pkg.highlighted
                        ? 'bg-[#B9FF00]/15 border-[#B9FF00]/40 text-[#B9FF00]'
                        : 'bg-white/[0.04] border-white/10 text-[#F5F5F5]/70'
                    }`}
                  >
                    {pkg.tag}
                  </span>
                  <span className="text-xs font-mono text-[#F5F5F5]/45">
                    {pkg.timeline}
                  </span>
                </div>

                <h3 className="font-display font-bold text-2xl text-[#F5F5F5]">
                  {pkg.name}
                </h3>
                <p className="font-display font-bold text-3xl text-[#B9FF00] mt-2">
                  {pkg.price}
                </p>
                <p className="text-sm text-[#F5F5F5]/65 mt-3 leading-relaxed">
                  {pkg.description}
                </p>

                <ul className="mt-7 space-y-3 border-t border-white/10 pt-6">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-[#F5F5F5]/80"
                    >
                      <Check className="w-4 h-4 text-[#B9FF00] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contacto"
                className={`mt-8 w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full text-sm font-semibold transition-colors ${
                  pkg.highlighted
                    ? 'bg-[#B9FF00] text-[#050505] hover:bg-[#c8ff33]'
                    : 'bg-white/[0.06] text-[#F5F5F5] hover:bg-white/[0.12]'
                }`}
              >
                {pkg.cta}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
