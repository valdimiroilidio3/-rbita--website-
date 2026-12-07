import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, Copy, MessageCircle } from 'lucide-react'

const EMAIL = 'ola@orbita.studio'
const WHATSAPP_URL =
  'https://wa.me/351910000000?text=Ol%C3%A1%20ORBITA%C2%AE%2C%20gostava%20de%20agendar%20uma%20chamada%20sobre%20o%20meu%20projeto.'

export function ContactCTA() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return
    setSubmitted(true)
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback ignored
    }
  }

  return (
    <section id="contacto" className="py-24 sm:py-32 bg-[#080808] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left CTA */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#B9FF00] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#B9FF00]" />
              <span>Contacto</span>
            </div>
            <h2
              className="font-display font-bold tracking-tighter text-[#F5F5F5] leading-[0.98]"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)' }}
            >
              Tem uma ideia? Vamos construir.
            </h2>
            <p className="mt-5 text-base text-[#F5F5F5]/70 leading-relaxed max-w-lg">
              Agenda uma chamada de descoberta gratuita de 20 minutos ou envia
              uma mensagem direta. Sem compromisso. Respondemos em menos de 24h.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#B9FF00] text-[#050505] font-semibold text-sm hover:bg-[#c8ff33] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Falar no WhatsApp
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/15 bg-white/[0.03] text-sm font-mono text-[#F5F5F5] hover:border-white/35 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#B9FF00]" />
                    Email copiado
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#F5F5F5]/60" />
                    {EMAIL}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Interactive Form */}
          <div className="lg:col-span-6 rounded-3xl border border-white/10 bg-[#050505] p-6 sm:p-8">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#B9FF00]/15 border border-[#B9FF00]/40 flex items-center justify-center mx-auto text-[#B9FF00]">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-2xl text-[#F5F5F5]">
                  Mensagem recebida
                </h3>
                <p className="text-sm text-[#F5F5F5]/65 max-w-sm mx-auto">
                  Obrigado, {name}. A equipa da ORBITA® vai analisar o teu
                  pedido e responder para {email} em menos de 24 horas.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false)
                    setName('')
                    setEmail('')
                    setMessage('')
                  }}
                  className="text-xs font-mono text-[#B9FF00] underline underline-offset-4"
                >
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono uppercase tracking-wider text-[#F5F5F5]/55 mb-2"
                  >
                    Nome
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="O teu nome"
                    className="w-full rounded-xl border border-white/15 bg-[#0B0B0B] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#F5F5F5]/30 focus:outline-none focus:border-[#B9FF00]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono uppercase tracking-wider text-[#F5F5F5]/55 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nome@empresa.com"
                    className="w-full rounded-xl border border-white/15 bg-[#0B0B0B] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#F5F5F5]/30 focus:outline-none focus:border-[#B9FF00]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-[#F5F5F5]/55 mb-2"
                  >
                    Sobre o projeto
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Conta-nos brevemente o que queres construir, prazos ou objetivos..."
                    className="w-full rounded-xl border border-white/15 bg-[#0B0B0B] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#F5F5F5]/30 focus:outline-none focus:border-[#B9FF00] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#B9FF00] text-[#050505] font-semibold text-sm hover:bg-[#c8ff33] transition-colors"
                >
                  Enviar mensagem
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
