import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { FAQS } from '../data/orbitaData'

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<string | null>(FAQS[0].index)

  return (
    <section id="faq" className="py-24 sm:py-32 bg-[#050505] border-b border-white/10">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#B9FF00] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#B9FF00]" />
            <span>FAQ</span>
          </div>
          <h2
            className="font-display font-bold tracking-tighter text-[#F5F5F5] leading-[1.02]"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)' }}
          >
            Perguntas frequentes.
          </h2>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {FAQS.map((faq) => {
            const isOpen = openIndex === faq.index
            return (
              <div key={faq.index} className="py-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : faq.index)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9FF00] rounded-lg"
                >
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span className="text-xs font-mono text-[#B9FF00]">
                      {faq.index}
                    </span>
                    <span className="font-display font-semibold text-base sm:text-lg text-[#F5F5F5] group-hover:text-[#B9FF00] transition-colors">
                      {faq.question}
                    </span>
                  </div>
                  <span className="shrink-0 w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-[#F5F5F5]/70 group-hover:border-[#B9FF00] group-hover:text-[#B9FF00] transition-colors">
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pl-9 sm:pl-11 pr-4 text-sm sm:text-base text-[#F5F5F5]/70 leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
