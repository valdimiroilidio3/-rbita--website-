import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Estúdio', href: '#estudio' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Portefólio', href: '#portfolio' },
  { label: 'Processo', href: '#processo' },
  { label: 'Pacotes', href: '#pacotes' },
  { label: 'FAQ', href: '#faq' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#050505]/85 backdrop-blur-xl border-b border-white/10 py-3.5'
          : 'bg-transparent border-b border-white/[0.06] py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Wordmark aligned left */}
        <a
          href="#"
          className="flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9FF00] rounded-sm"
        >
          <span className="font-display font-bold tracking-tight text-lg text-[#F5F5F5]">
            ORBITA<sup className="text-[10px] text-[#B9FF00] ml-0.5">®</sup>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium tracking-wide text-[#F5F5F5]/70 hover:text-[#F5F5F5] transition-colors focus:outline-none focus-visible:text-[#B9FF00]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Primary CTA */}
        <div className="hidden md:flex items-center">
          <a
            href="#contacto"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm border border-[#B9FF00]/60 bg-[#B9FF00]/[0.06] text-[#B9FF00] text-xs font-mono uppercase tracking-wider hover:bg-[#B9FF00] hover:text-[#050505] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9FF00]"
          >
            Iniciar projeto
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden p-2 rounded-sm border border-white/15 bg-white/[0.04] text-[#F5F5F5] hover:border-[#B9FF00]/60 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full inset-x-0 bg-[#050505]/95 backdrop-blur-2xl border-b border-white/10 px-5 py-6"
          >
            <nav aria-label="Navegação mobile" className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 px-3 rounded-sm text-base font-display font-medium text-[#F5F5F5]/85 hover:text-[#F5F5F5] hover:bg-white/[0.05] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contacto"
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-sm bg-[#B9FF00] text-[#050505] font-semibold text-sm"
              >
                Iniciar projeto
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
