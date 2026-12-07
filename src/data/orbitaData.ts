export interface Project {
  id: string
  index: string
  title: string
  subtitle: string
  category: string
  year: string
  context: string
  contribution: string
  stack: string[]
  accent: string
  surfaces: [string, string, string]
}

export const PROJECTS: Project[] = [
  {
    id: 'krono-saas',
    index: '01',
    title: 'Krono OS',
    subtitle: 'Plataforma de gestão operacional e faturação para equipas remotas',
    category: 'SaaS & Design System',
    year: '2026',
    context:
      'Equipas distribuídas precisavam de consolidar controlo de horas, faturação e aprovações numa única interface rápida, sem fricção visual.',
    contribution:
      'Arquitetura de informação, Design System completo em modo escuro, prototipagem interativa e implementação frontend com foco em velocidade.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'REST API'],
    accent: '#B9FF00',
    surfaces: [
      'Painel executivo em tempo real',
      'Fluxo de faturação em 2 cliques',
      'Sistema de tokens e componentes',
    ],
  },
  {
    id: 'vela-clinic',
    index: '02',
    title: 'Vela Med',
    subtitle: 'Presença digital e portal de marcação para clínica de medicina preventiva',
    category: 'Web & Conversão',
    year: '2025',
    context:
      'A clínica necessitava de transmitir confiança clínica contemporânea e simplificar o agendamento mobile para novos pacientes.',
    contribution:
      'Direção de arte editorial, copywriting estruturado, otimização SEO técnico e fluxo de marcação integrado com WhatsApp e calendário.',
    stack: ['Next.js', 'TypeScript', 'SEO Técnico', 'UI/UX', 'Analytics'],
    accent: '#E2E8F0',
    surfaces: [
      'Identidade editorial limpa',
      'Agendamento mobile-first',
      'Estrutura SEO local',
    ],
  },
  {
    id: 'pulse-ai',
    index: '03',
    title: 'Pulse Desk',
    subtitle: 'Assistente de triagem e atendimento automatizado para suporte B2B',
    category: 'Produto AI & Dashboard',
    year: '2025',
    context:
      'Equipas de suporte perdiam horas a classificar pedidos repetitivos antes de os encaminhar para especialistas.',
    contribution:
      'Conceção da experiência conversacional, interface de supervisão humana e integração de fluxos automáticos 24/7.',
    stack: ['React', 'Node.js', 'WebSockets', 'AI Workflows', 'Design System'],
    accent: '#B9FF00',
    surfaces: [
      'Triagem automática 24/7',
      'Consola de supervisão',
      'Métricas de resolução',
    ],
  },
  {
    id: 'mono-commerce',
    index: '04',
    title: 'Mono Studio',
    subtitle: 'E-commerce editorial de edição limitada para mobiliário e objetos',
    category: 'E-commerce & Direção de Arte',
    year: '2024',
    context:
      'Uma marca independente procurava uma loja online que tratasse cada peça como objeto de galeria, mantendo checkout rápido.',
    contribution:
      'Direção visual cinematográfica, galeria com transições suaves, páginas de produto de alta legibilidade e checkout otimizado.',
    stack: ['TypeScript', 'Headless Commerce', 'Motion Design', 'Performance'],
    accent: '#D4D4D8',
    surfaces: [
      'Catálogo editorial imersivo',
      'Ficha de produto detalhada',
      'Checkout direto sem distrações',
    ],
  },
]

export interface ServiceItem {
  id: string
  index: string
  title: string
  subtitle: string
  description: string
  deliverables: string[]
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'strategy',
    index: '01',
    title: 'Ideia & Estratégia',
    subtitle: 'Descoberta de produto',
    description:
      'Transformamos a tua ideia num plano claro antes de escrever uma linha de código. Definimos objetivos, público e escopo sem desperdício.',
    deliverables: ['Pesquisa', 'Roadmap', 'MVP'],
  },
  {
    id: 'ux',
    index: '02',
    title: 'UX Design',
    subtitle: 'Experiência do utilizador',
    description:
      'Estruturamos fluxos intuitivos para que o teu produto pareça natural desde o primeiro clique, reduzindo atrito e abandono.',
    deliverables: ['Fluxos', 'Wireframes', 'Protótipo'],
  },
  {
    id: 'ui-brand',
    index: '03',
    title: 'UI & Identidade',
    subtitle: 'Interface & sistema visual',
    description:
      'Uma interface contemporânea com identidade própria, pensada para gerar autoridade, confiança e diferenciação imediata.',
    deliverables: ['UI Design', 'Identidade', 'Design System'],
  },
  {
    id: 'development',
    index: '04',
    title: 'Desenvolvimento',
    subtitle: 'Frontend · Backend · API',
    description:
      'Construímos produtos rápidos, fiáveis e preparados para escalar, com código limpo e arquitetura moderna.',
    deliverables: ['Frontend', 'Backend', 'API & CMS'],
  },
  {
    id: 'seo',
    index: '05',
    title: 'SEO Técnico',
    subtitle: 'Visibilidade orgânica',
    description:
      'Estruturamos semântica, velocidade e metadados para que o teu website seja encontrado por quem realmente procura o teu serviço.',
    deliverables: ['Arquitetura', 'Core Web Vitals', 'Indexação'],
  },
  {
    id: 'security-speed',
    index: '06',
    title: 'Segurança & Velocidade',
    subtitle: 'Rápido e protegido',
    description:
      'Otimização de carregamento, boas práticas de segurança, SSL e cópias de segurança para operação contínua sem sobressaltos.',
    deliverables: ['SSL', 'Backups', 'Performance'],
  },
  {
    id: 'launch-care',
    index: '07',
    title: 'Lançamento & Care',
    subtitle: 'Alojamento · Manutenção · Suporte',
    description:
      'Lançamos o teu produto e continuamos ao teu lado depois da publicação, garantindo atualizações e estabilidade.',
    deliverables: ['Hosting', 'Atualizações', 'Suporte'],
  },
  {
    id: 'marketing',
    index: '08',
    title: 'Estratégia Digital',
    subtitle: 'Sessões de acompanhamento',
    description:
      'Plano de crescimento adaptado ao teu produto, metas e orçamento. Sem templates genéricos.',
    deliverables: ['Opcional', 'Posicionamento', 'Conversão'],
  },
]

export const PROCESS_STEPS = [
  {
    index: '01',
    title: 'Ideia',
    description: 'Compreendemos os teus objetivos, o mercado e o que precisa de acontecer.',
  },
  {
    index: '02',
    title: 'UX',
    description: 'Desenhamos a arquitetura, os fluxos e a lógica de utilização.',
  },
  {
    index: '03',
    title: 'UI',
    description: 'Criamos a direção de arte, tipografia e interface final.',
  },
  {
    index: '04',
    title: 'Desenvolvimento',
    description: 'Implementamos em código limpo, responsivo e de alta performance.',
  },
  {
    index: '05',
    title: 'SEO & Segurança',
    description: 'Validamos velocidade, acessibilidade, semântica e proteção.',
  },
  {
    index: '06',
    title: 'Lançamento',
    description: 'Publicamos em produção e continuamos disponíveis para evoluir.',
  },
]

export const PACKAGES = [
  {
    name: 'Presença & Marca',
    tag: 'Websites & Landing Pages',
    price: 'Desde €1.400',
    timeline: '2 – 3 semanas',
    description:
      'Ideal para estúdios, marcas e empresas que precisam de uma presença digital memorável e orientada à conversão.',
    features: [
      'Direção de arte e UI personalizada',
      'Copywriting e estrutura editorial',
      'Responsivo desktop, tablet e mobile',
      'SEO técnico e performance otimizada',
      'Integração com formulário e WhatsApp',
    ],
    cta: 'Pedir proposta',
    highlighted: false,
  },
  {
    name: 'Produto Digital / SaaS',
    tag: 'Mais procurado',
    price: 'Desde €3.200',
    timeline: '4 – 8 semanas',
    description:
      'Para fundadores e equipas que vão lançar uma aplicação web, dashboard, plataforma SaaS ou e-commerce à medida.',
    features: [
      'Descoberta de produto & UX completo',
      'Design System escalável (Figma + Código)',
      'Desenvolvimento Frontend & API/Backend',
      'Autenticação, painéis e fluxos complexos',
      'Acompanhamento direto até ao lançamento',
    ],
    cta: 'Agendar chamada',
    highlighted: true,
  },
  {
    name: 'ORBITA Care',
    tag: 'Pós-lançamento',
    price: 'Desde €180/mês',
    timeline: 'Contínuo',
    description:
      'Não desaparecemos depois do lançamento. Cuidamos do alojamento, atualizações, segurança e pequenas evoluções.',
    features: [
      'Monitorização e backups automáticos',
      'Atualizações técnicas e de segurança',
      'Otimização contínua de velocidade',
      'Suporte prioritário direto',
    ],
    cta: 'Saber mais',
    highlighted: false,
  },
]

export const FAQS = [
  {
    index: '01',
    question: 'Quanto custa um projeto na ORBITA®?',
    answer:
      'Os nossos pacotes base começam nos €1.400 para websites e €3.200 para produtos digitais/SaaS. Cada projeto recebe um orçamento fechado e transparente após a primeira chamada de descoberta.',
  },
  {
    index: '02',
    question: 'Quanto tempo demora do briefing ao lançamento?',
    answer:
      'Websites institucionais ou landing pages ficam prontos em 2 a 3 semanas. Produtos digitais, SaaS ou plataformas à medida demoram normalmente entre 4 e 8 semanas, com entregas semanais visíveis.',
  },
  {
    index: '03',
    question: 'Trabalham com clientes internacionais?',
    answer:
      'Sim. A partir de Portugal, colaboramos com equipas e fundadores em toda a Europa e remotamente a nível global, em Português e Inglês.',
  },
  {
    index: '04',
    question: 'O website inclui otimização SEO e integração com WhatsApp?',
    answer:
      'Sim. Todos os projetos são entregues com estrutura semântica preparada para motores de busca, carregamento rápido e integrações diretas com formulários ou WhatsApp.',
  },
  {
    index: '05',
    question: 'Oferecem suporte depois do lançamento?',
    answer:
      'Sim. Através do plano ORBITA Care asseguramos alojamento, manutenção, backups, segurança e suporte contínuo pela mesma equipa que construiu o produto.',
  },
]
