import { motion } from 'framer-motion'

export function Testimonials() {
  return (
    <section className="py-20 sm:py-28 bg-[#050505] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-white/10 bg-[#0B0B0B] p-8 sm:p-14 text-center max-w-4xl mx-auto"
        >
          <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#B9FF00] mb-6">
            Compromisso ORBITA®
          </span>
          <blockquote
            className="font-display font-medium tracking-tight text-[#F5F5F5] leading-snug"
            style={{ fontSize: 'clamp(1.35rem, 2.8vw, 2.25rem)' }}
          >
            “Não entregamos templates disfarçados. Cada projeto é desenhado de
            raiz para representar a tua marca, carregar em milissegundos e
            transformar visitas em conversas reais.”
          </blockquote>
          <p className="mt-6 text-xs font-mono text-[#F5F5F5]/50">
            ORBITA® DIGITAL PRODUCT STUDIO · COIMBRA, PORTUGAL
          </p>
        </motion.div>
      </div>
    </section>
  )
}
