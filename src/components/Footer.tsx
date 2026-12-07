export function Footer() {
  return (
    <footer className="bg-[#050505] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-[#B9FF00]" />
              <span className="font-display font-bold text-xl text-[#F5F5F5]">
                ORBITA<sup className="text-[10px] text-[#B9FF00] ml-0.5">®</sup>
              </span>
            </div>
            <p className="text-sm text-[#F5F5F5]/60 max-w-xs leading-relaxed">
              Estúdio de produto digital. Desenhamos e construímos websites,
              SaaS e experiências digitais de alta performance.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-mono uppercase tracking-widest text-[#F5F5F5]/45 mb-4">
              Navegação
            </p>
            <ul className="space-y-2.5 text-sm text-[#F5F5F5]/75">
              <li>
                <a href="#portfolio" className="hover:text-[#B9FF00] transition-colors">
                  Portefólio
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-[#B9FF00] transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#processo" className="hover:text-[#B9FF00] transition-colors">
                  Processo
                </a>
              </li>
              <li>
                <a href="#pacotes" className="hover:text-[#B9FF00] transition-colors">
                  Pacotes
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#B9FF00] transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-mono uppercase tracking-widest text-[#F5F5F5]/45 mb-4">
              Contacto & Localização
            </p>
            <ul className="space-y-2.5 text-sm text-[#F5F5F5]/75">
              <li>ola@orbita.studio</li>
              <li>Coimbra, Portugal · Remoto Global</li>
              <li className="pt-2 flex gap-4 text-xs font-mono text-[#F5F5F5]/55">
                <a href="#contacto" className="hover:text-[#B9FF00]">
                  LinkedIn
                </a>
                <a href="#contacto" className="hover:text-[#B9FF00]">
                  Instagram
                </a>
                <a href="#contacto" className="hover:text-[#B9FF00]">
                  Behance
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#F5F5F5]/45">
          <span>© {new Date().getFullYear()} ORBITA®. Todos os direitos reservados.</span>
          <span>GHOST EDITION · PT / EN</span>
        </div>
      </div>
    </footer>
  )
}
