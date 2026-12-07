// Conteúdo da landing page do Cortaí (pt-BR).
// Contrato de tipos: ARCHITECTURE.md §3. Não adicionar números de clientes, avaliações ou depoimentos.

export type IconKey =
  | "calendar" | "link" | "user" | "users" | "whatsapp" | "bell" | "cash" | "percent"
  | "box" | "chart" | "excel" | "clock" | "pix" | "crown" | "gift" | "cashback"
  | "megaphone" | "sparkles" | "receipt" | "store" | "headset" | "scissors" | "chair"
  | "phone" | "notebook" | "check" | "shield" | "import" | "list" | "star";
export type PlanId = "essencial" | "pro" | "premium" | "rede";
export type BookingStatus = "agendado" | "confirmado" | "na-cadeira" | "finalizado" | "faltou";
export type Cta = { label: string; href: string };
/** Absolute in-page anchors ("/#planos") so they work from any route, or a route ("/app"). */
export type NavItem = { label: string; href: string };
export type ImageRef = { src: `/images/${string}.webp`; alt: string };
export type IconItem = { icon: IconKey; title: string; text: string };
export type WhatsAppMessage = { contactName: string; lines: string[]; time: string; quickReplies?: string[] };
export type SiteContent = { name: "Cortaí"; title: string; description: string; url: string };
export type LinksContent = { signup: string; login: string; whatsapp: string };
export type NavContent = { items: NavItem[]; login: Cta; cta: Cta; ctaShort: string; menuOpenLabel: string; menuCloseLabel: string; skipToContent: string };
export type HeroContent = {
  eyebrow: string; title: string; titleHighlight: string; lead: string;
  primaryCta: Cta; secondaryCta: Cta; checks: string[]; image: ImageRef; bubble: WhatsAppMessage;
  agendaChip: { time: string; text: string; status: BookingStatus };
};
export type ProblemContent = { eyebrow: string; title: string; lead: string; pains: IconItem[]; closing: string; image: ImageRef };
export type HowItWorksContent = { eyebrow: string; title: string; lead: string; steps: [IconItem, IconItem, IconItem]; demoCaption: string };
export type BookingDemoContent = {
  shopName: string; headerNote: string;
  stepLabels: { service: string; barber: string; time: string; details: string; done: string };
  services: { id: string; name: string; durationMin: number; price: number }[];
  barbers: { id: string; name: string; initials: string }[];
  times: { time: string; available: boolean }[];
  form: { nameLabel: string; phoneLabel: string; sampleName: string; samplePhone: string; submit: string };
  backLabel: string; restartLabel: string;
  whatsapp: { contactName: string; confirmTemplate: string[]; reminder: string; quickReplies: string[]; time: string };
};
export type AgendaBooking = { start: string; durationMin: number; client: string; service: string; status: BookingStatus };
export type AgendaContent = {
  eyebrow: string; title: string; lead: string; bullets: string[];
  demo: { dateLabel: string; dayStart: string; dayEnd: string; nowLabel: string; nowAt: string; freeLabel: string;
    barbers: { name: string; initials: string; bookings: AgendaBooking[] }[];
    statusLabels: Record<BookingStatus, string> };
};
export type Feature = IconItem & { plan: PlanId };
export type FeaturesContent = { eyebrow: string; title: string; lead: string; planLabel: Record<PlanId, string>; items: Feature[]; image: ImageRef };
export type Persona = { id: "dono" | "gestor" | "barbeiro" | "cliente" | "rede"; icon: IconKey; title: string; subtitle: string; text: string; plan?: PlanId };
export type PersonasContent = { eyebrow: string; title: string; lead: string; items: Persona[]; image: ImageRef; planPrefix: string };
export type Plan = {
  id: PlanId; name: string; monthly: number; audience: string; barbers: string; reminders: string;
  includesPrevious?: string; features: string[]; support: string; cta: Cta; highlighted?: boolean;
};
export type PricingContent = {
  eyebrow: string; title: string; lead: string;
  billing: { legend: string; monthly: string; annual: string; annualBadge: string };
  perMonth: string; annualNote: string; annualSaving: string; monthlyNote: string; highlightBadge: string;
  srMonthly: string; srAnnual: string;
  plans: [Plan, Plan, Plan, Plan];
  extraBarber: { price: 15; label: string };
  trialFacts: string[];
};
export type Faq = { q: string; a: string };
export type FaqContent = { eyebrow: string; title: string; lead: string; items: Faq[]; contactCta: Cta };
export type FinalCtaContent = { eyebrow: string; title: string; lead: string; primaryCta: Cta; secondaryCta: Cta; checks: string[]; image: ImageRef };
export type FooterContent = { tagline: string; columns: { title: string; links: Cta[] }[]; legal: string };

/* ------------------------------------------------------------------ */
/* Site e links                                                        */
/* ------------------------------------------------------------------ */

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://app.cortai.com.br";

export const site: SiteContent = {
  name: "Cortaí",
  title: "Cortaí · Agenda online e lembrete no WhatsApp para barbearia",
  description:
    "Agenda online, lembrete automático no WhatsApp, caixa do dia e comissão por barbeiro. O sistema da barbearia que reduz falta e enche a cadeira. Teste 14 dias grátis.",
  url: "https://cortai.com.br",
};

export const links: LinksContent = {
  signup: `${APP_URL}/cadastro`,
  login: `${APP_URL}/entrar`,
  whatsapp: "https://wa.me/5511999999999", // TODO: número real
};

/* ------------------------------------------------------------------ */
/* Navegação                                                           */
/* ------------------------------------------------------------------ */

export const nav: NavContent = {
  items: [
    { label: "Como funciona", href: "/#como-funciona" },
    { label: "Recursos", href: "/#recursos" },
    { label: "App", href: "/app" },
    { label: "Planos", href: "/#planos" },
    { label: "Perguntas", href: "/#perguntas" },
  ],
  login: { label: "Entrar", href: links.login },
  cta: { label: "Testar 14 dias grátis", href: links.signup },
  ctaShort: "Testar grátis",
  menuOpenLabel: "Abrir menu",
  menuCloseLabel: "Fechar menu",
  skipToContent: "Pular para o conteúdo",
};

/* ------------------------------------------------------------------ */
/* 1. Hero                                                             */
/* ------------------------------------------------------------------ */

export const hero: HeroContent = {
  eyebrow: "Sistema para barbearia",
  title: "Cadeira vazia é dinheiro que não volta.",
  titleHighlight: "dinheiro que não volta",
  lead:
    "O cliente marca sozinho pelo link, o WhatsApp confirma e lembra 2 horas antes. Você corta, a agenda se vira.",
  primaryCta: { label: "Testar 14 dias grátis", href: links.signup },
  secondaryCta: { label: "Ver como funciona", href: "#como-funciona" },
  checks: ["14 dias grátis", "Pix automático ou cartão", "Pronto em 10 minutos"],
  image: {
    src: "/images/hero.webp",
    alt: "Barbeiro passando a máquina no degradê de um cliente sentado na cadeira de couro",
  },
  bubble: {
    contactName: "Barbearia do Bairro",
    lines: [
      "Fala, Lucas! Seu horário tá marcado:",
      "Corte com Rafael, hoje às 14:30.",
      "Responda 1 para confirmar ou 2 para cancelar.",
    ],
    time: "09:12",
    quickReplies: ["1 - Confirmar", "2 - Cancelar"],
  },
  agendaChip: { time: "14:30", text: "Corte · Rafa", status: "confirmado" },
};

/* ------------------------------------------------------------------ */
/* 2. Problema                                                         */
/* ------------------------------------------------------------------ */

export const problem: ProblemContent = {
  eyebrow: "O dia a dia sem sistema",
  title: "Barbeiro bom não devia perder tempo com isso",
  lead: "A tesoura tá na mão, mas a cabeça tá no celular, no caderno e no horário que ficou vago.",
  pains: [
    {
      icon: "chair",
      title: "Horário vazio e cliente que falta",
      text: "O cliente marca, esquece e não avisa. A cadeira fica parada e ninguém repõe aquele horário.",
    },
    {
      icon: "notebook",
      title: "Caixa e comissão no caderno",
      text: "No fim da semana ninguém sabe ao certo quanto entrou nem quanto cada barbeiro tem para receber.",
    },
    {
      icon: "whatsapp",
      title: "WhatsApp no meio do corte",
      text: "Para, limpa a mão, responde \"tem horário hoje?\" e volta. Toda hora, o dia inteiro.",
    },
  ],
  closing: "Cada cadeira vazia é um corte que não volta.",
  image: {
    src: "/images/chair.webp",
    alt: "Cadeira de barbeiro de couro vazia, com a luz do sol entrando pela porta",
  },
};

/* ------------------------------------------------------------------ */
/* 3. Como funciona                                                    */
/* ------------------------------------------------------------------ */

export const howItWorks: HowItWorksContent = {
  eyebrow: "Como funciona",
  title: "Três passos e a agenda anda sozinha",
  lead: "Você configura uma vez. Depois disso, o cliente marca e o WhatsApp faz o resto.",
  steps: [
    {
      icon: "import",
      title: "Configura em 10 minutos",
      text: "Cadastre serviços, preços e barbeiros. Importe os clientes direto da agenda do celular.",
    },
    {
      icon: "link",
      title: "Divulga o seu link",
      text: "Coloque o link na bio do Instagram, no status e no WhatsApp. Ele é a porta da sua barbearia.",
    },
    {
      icon: "whatsapp",
      title: "O cliente marca, o WhatsApp confirma",
      text: "O cliente escolhe serviço, barbeiro e horário. Chega a confirmação na hora e o lembrete 2 horas antes.",
    },
  ],
  demoCaption: "Clique e teste: é assim que o seu cliente marca, sem baixar app e sem criar senha.",
};

export const bookingDemo: BookingDemoContent = {
  shopName: "Barbearia do Bairro",
  headerNote: "Agende em 30 segundos",
  stepLabels: {
    service: "Escolha o serviço",
    barber: "Escolha o barbeiro",
    time: "Escolha o horário",
    details: "Seus dados",
    done: "Horário marcado!",
  },
  services: [
    { id: "corte", name: "Corte", durationMin: 30, price: 45 },
    { id: "barba", name: "Barba", durationMin: 30, price: 35 },
    { id: "corte-barba", name: "Corte + barba", durationMin: 60, price: 70 },
    { id: "pigmentacao", name: "Pigmentação", durationMin: 30, price: 40 },
  ],
  barbers: [
    { id: "rafael", name: "Rafael", initials: "RA" },
    { id: "diego", name: "Diego", initials: "DI" },
    { id: "thiago", name: "Thiago", initials: "TH" },
  ],
  times: [
    { time: "09:00", available: false },
    { time: "09:30", available: true },
    { time: "10:00", available: true },
    { time: "10:30", available: false },
    { time: "11:00", available: true },
    { time: "14:00", available: false },
    { time: "14:30", available: true },
    { time: "15:00", available: true },
  ],
  form: {
    nameLabel: "Seu nome",
    phoneLabel: "Celular (WhatsApp)",
    sampleName: "Lucas",
    samplePhone: "(11) 98765-4321",
    submit: "Confirmar horário",
  },
  backLabel: "Voltar",
  restartLabel: "Testar de novo",
  whatsapp: {
    contactName: "Barbearia do Bairro",
    confirmTemplate: [
      "Fala, {nome}! Seu horário tá marcado:",
      "{servico} com {barbeiro}, às {horario}.",
      "Responda 1 para confirmar ou 2 para cancelar.",
    ],
    reminder: "Lembrete: seu horário é daqui a 2 horas. Até já!",
    quickReplies: ["1 - Confirmar", "2 - Cancelar"],
    time: "agora",
  },
};

/* ------------------------------------------------------------------ */
/* 4. Agenda                                                           */
/* ------------------------------------------------------------------ */

export const agenda: AgendaContent = {
  eyebrow: "Agenda do dia",
  title: "Bateu o olho, sabe como tá o dia",
  lead: "Todos os barbeiros lado a lado, com o status de cada cliente. Do balcão ou do celular.",
  bullets: [
    "Status em cada horário: agendado, confirmado, na cadeira, finalizado ou faltou",
    "Cliente que respondeu 2 libera o horário na hora",
    "Cada barbeiro vê a própria agenda no celular",
    "Ficha do cliente com histórico de cortes",
  ],
  demo: {
    dateLabel: "Sábado, 12 de dezembro",
    dayStart: "09:00",
    dayEnd: "13:00",
    nowLabel: "Agora",
    nowAt: "11:10",
    freeLabel: "Livre",
    barbers: [
      {
        name: "Rafael",
        initials: "RA",
        bookings: [
          { start: "09:00", durationMin: 30, client: "Lucas", service: "Corte", status: "finalizado" },
          { start: "09:30", durationMin: 60, client: "André", service: "Corte + barba", status: "finalizado" },
          { start: "11:00", durationMin: 30, client: "Marcos", service: "Corte", status: "na-cadeira" },
          { start: "12:00", durationMin: 30, client: "Bruno", service: "Barba", status: "confirmado" },
        ],
      },
      {
        name: "Diego",
        initials: "DI",
        bookings: [
          { start: "09:00", durationMin: 30, client: "Felipe", service: "Barba", status: "faltou" },
          { start: "10:00", durationMin: 30, client: "Caio", service: "Corte", status: "finalizado" },
          { start: "11:30", durationMin: 60, client: "João", service: "Corte + barba", status: "agendado" },
        ],
      },
      {
        name: "Thiago",
        initials: "TH",
        bookings: [
          { start: "09:30", durationMin: 30, client: "Pedro", service: "Pigmentação", status: "finalizado" },
          { start: "10:30", durationMin: 60, client: "Gustavo", service: "Corte + barba", status: "na-cadeira" },
          { start: "12:30", durationMin: 30, client: "Vitor", service: "Corte", status: "confirmado" },
        ],
      },
    ],
    statusLabels: {
      agendado: "Agendado",
      confirmado: "Confirmado",
      "na-cadeira": "Na cadeira",
      finalizado: "Finalizado",
      faltou: "Faltou",
    },
  },
};

/* ------------------------------------------------------------------ */
/* 5. Recursos                                                         */
/* ------------------------------------------------------------------ */

export const features: FeaturesContent = {
  eyebrow: "Recursos",
  title: "Tudo que a barbearia precisa, sem enrolação",
  lead: "Comece com o básico bem feito. Quando a equipe crescer, o sistema cresce junto.",
  planLabel: {
    essencial: "Todos os planos",
    pro: "A partir do Pro",
    premium: "Premium e Rede",
    rede: "Rede",
  },
  items: [
    {
      icon: "calendar",
      title: "Agenda e link de agendamento",
      text: "O cliente marca pelo link, sem app e sem senha. Só nome e celular.",
      plan: "essencial",
    },
    {
      icon: "bell",
      title: "Lembrete no WhatsApp",
      text: "Confirmação com 1 ou 2 e lembrete 2 horas antes. Menos falta, menos cadeira parada.",
      plan: "essencial",
    },
    {
      icon: "cash",
      title: "Caixa do dia",
      text: "Pix, dinheiro e cartão no mesmo lugar. Fechou a porta, sabe quanto entrou.",
      plan: "essencial",
    },
    {
      icon: "user",
      title: "Ficha do cliente",
      text: "Histórico de cortes, preferências e contato de cada cliente.",
      plan: "essencial",
    },
    {
      icon: "percent",
      title: "Comissão por barbeiro",
      text: "Comissão calculada a cada atendimento e fechamento semanal sem conta no caderno.",
      plan: "pro",
    },
    {
      icon: "box",
      title: "Estoque e venda de produtos",
      text: "Pomada, óleo e shampoo com entrada, saída e venda no caixa.",
      plan: "pro",
    },
    {
      icon: "chart",
      title: "Relatórios completos",
      text: "Faturamento, ticket médio e ocupação por barbeiro. Exporta para Excel.",
      plan: "pro",
    },
    {
      icon: "pix",
      title: "Sinal no Pix e lista de espera",
      text: "Cobre um sinal para segurar o horário e encaixe quem está na fila quando alguém cancela.",
      plan: "pro",
    },
    {
      icon: "crown",
      title: "Clube de assinatura",
      text: "Planos de corte mensal com cobrança recorrente. Dinheiro certo todo mês.",
      plan: "premium",
    },
    {
      icon: "gift",
      title: "Fidelidade e cashback",
      text: "A cada 10 cortes, 1 grátis. E cashback para o cliente voltar antes.",
      plan: "premium",
    },
    {
      icon: "megaphone",
      title: "Campanhas no WhatsApp",
      text: "Mensagem de aniversário e chamada automática para o cliente sumido há 45 dias.",
      plan: "premium",
    },
    {
      icon: "store",
      title: "Várias unidades",
      text: "Painel consolidado de todas as lojas e app do cliente com a marca da sua barbearia.",
      plan: "rede",
    },
  ],
  image: {
    src: "/images/tools.webp",
    alt: "Tesouras, pente e máquina de barbeiro sobre uma toalha preta",
  },
};

/* ------------------------------------------------------------------ */
/* 6. Para quem                                                        */
/* ------------------------------------------------------------------ */

export const personas: PersonasContent = {
  eyebrow: "Para quem é",
  title: "Feito para quem vive a barbearia",
  lead: "Do barbeiro que corta sozinho à rede com várias unidades. E para o cliente do outro lado.",
  items: [
    {
      id: "dono",
      icon: "scissors",
      title: "Dono que também corta",
      subtitle: "1 a 3 cadeiras",
      text: "Pare de responder WhatsApp no meio do corte, reduza as faltas e saiba quanto entrou no dia.",
      plan: "essencial",
    },
    {
      id: "gestor",
      icon: "users",
      title: "Gestor de equipe",
      subtitle: "4 a 10 barbeiros",
      text: "Comissão certa sem briga, relatório por barbeiro e controle do estoque de produtos.",
      plan: "pro",
    },
    {
      id: "barbeiro",
      icon: "phone",
      title: "Barbeiro",
      subtitle: "Comissionado ou aluga a cadeira",
      text: "Vê a própria agenda no celular e sabe quanto vai receber no fim da semana.",
    },
    {
      id: "cliente",
      icon: "user",
      title: "Cliente",
      subtitle: "Corta a cada 2 a 4 semanas",
      text: "Marca em 30 segundos sem baixar app e recebe o lembrete antes do horário.",
    },
    {
      id: "rede",
      icon: "store",
      title: "Rede ou franquia",
      subtitle: "2 ou mais unidades",
      text: "Visão consolidada de todas as lojas e app do cliente com a sua marca.",
      plan: "rede",
    },
  ],
  image: {
    src: "/images/shop.webp",
    alt: "Barbearia clara com fileira de cadeiras de couro preto e espelhos",
  },
  planPrefix: "Plano indicado:",
};

/* ------------------------------------------------------------------ */
/* 7. Planos                                                           */
/* ------------------------------------------------------------------ */

export const pricing: PricingContent = {
  eyebrow: "Planos",
  title: "Preço de barbearia, não de banco",
  lead: "Comece pelo que precisa hoje. Bateu o limite, o sistema avisa e sugere o próximo plano.",
  billing: {
    legend: "Forma de cobrança",
    monthly: "Mensal",
    annual: "Anual",
    annualBadge: "2 meses de desconto",
  },
  perMonth: "/mês",
  annualNote: "{total} cobrados por ano",
  annualSaving: "Economia de {valor}",
  monthlyNote: "Cobrado todo mês",
  highlightBadge: "Indicado para equipes",
  srMonthly: "Mostrando preços do plano mensal",
  srAnnual: "Mostrando preços do plano anual, com 2 meses de desconto",
  plans: [
    {
      id: "essencial",
      name: "Essencial",
      monthly: 55,
      audience: "Para o dono que corta e quer a agenda em dia",
      barbers: "Até 2 barbeiros",
      reminders: "300 lembretes no WhatsApp por mês",
      features: [
        "Agenda e link de agendamento",
        "Ficha do cliente",
        "Caixa do dia (Pix, dinheiro e cartão)",
        "Relatórios básicos",
      ],
      support: "Suporte por chat",
      cta: { label: "Testar o Essencial", href: links.signup },
    },
    {
      id: "pro",
      name: "Pro",
      monthly: 99,
      audience: "Para a barbearia com equipe",
      barbers: "Até 5 barbeiros",
      reminders: "1.000 lembretes no WhatsApp por mês",
      includesPrevious: "Tudo do Essencial, mais:",
      features: [
        "Comissão por barbeiro e fechamento semanal",
        "Estoque e venda de produtos",
        "Relatórios completos (faturamento, ticket médio, ocupação) e exportação para Excel",
        "Lista de espera e sinal no Pix para evitar falta",
      ],
      support: "Suporte por chat e WhatsApp",
      cta: { label: "Testar o Pro", href: links.signup },
      highlighted: true,
    },
    {
      id: "premium",
      name: "Premium",
      monthly: 169,
      audience: "Para quem quer o cliente voltando sempre",
      barbers: "Até 10 barbeiros",
      reminders: "3.000 lembretes no WhatsApp por mês",
      includesPrevious: "Tudo do Pro, mais:",
      features: [
        "Clube de assinatura com cobrança recorrente",
        "Fidelidade (a cada 10 cortes, 1 grátis) e cashback",
        "Campanhas no WhatsApp: aniversário e cliente sumido há 45 dias",
        "Assistente com IA: horários ociosos e sugestões de promoção",
        "Emissão de NFS-e",
      ],
      support: "Suporte prioritário",
      cta: { label: "Testar o Premium", href: links.signup },
    },
    {
      id: "rede",
      name: "Rede",
      monthly: 299,
      audience: "Para redes e franquias com várias unidades",
      barbers: "10 barbeiros por unidade",
      reminders: "3.000 lembretes por unidade",
      includesPrevious: "Tudo do Premium, mais:",
      features: [
        "Múltiplas unidades e painel consolidado",
        "App do cliente com a marca da sua barbearia",
      ],
      support: "Gerente de conta",
      cta: { label: "Testar o Rede", href: links.signup },
    },
  ],
  extraBarber: { price: 15, label: "Barbeiro extra: {preco}/mês" },
  trialFacts: [
    "14 dias grátis",
    "Pix automático ou cartão",
    "Atrasou? A conta fica só para leitura e nada é apagado",
  ],
};

/* ------------------------------------------------------------------ */
/* 8. Perguntas frequentes                                             */
/* ------------------------------------------------------------------ */

export const faq: FaqContent = {
  eyebrow: "Perguntas frequentes",
  title: "Tirando as dúvidas no balcão",
  lead: "Não achou a sua? Chama no WhatsApp que a gente responde.",
  items: [
    {
      q: "O cliente precisa baixar app ou criar senha?",
      a: "Não. Ele abre o seu link, escolhe serviço, barbeiro e horário e informa só nome e celular. Leva uns 30 segundos.",
    },
    {
      q: "Como funcionam os lembretes no WhatsApp?",
      a: "Assim que o cliente marca, chega uma mensagem para ele responder 1 para confirmar ou 2 para cancelar. Duas horas antes do horário, vai o lembrete.\n\nCada plano tem uma quantidade de lembretes por mês. Se chegar perto do limite, o sistema avisa e sugere o plano seguinte.",
    },
    {
      q: "Como funciona o teste de 14 dias?",
      a: "Você usa o sistema completo por 14 dias, de graça. Se decidir não continuar, a conta fica em modo leitura e nada é apagado: seus clientes e o histórico continuam lá.",
    },
    {
      q: "Como eu pago?",
      a: "Por Pix automático ou cartão de crédito. Se um pagamento não entrar, a conta passa para modo leitura até regularizar. Nenhum dado é apagado.",
    },
    {
      q: "Tem desconto no plano anual?",
      a: "Tem. No anual você paga 10 meses e leva 12, ou seja, 2 meses de desconto.",
    },
    {
      q: "E se eu tiver mais barbeiros do que o plano permite?",
      a: "Cada barbeiro acima do limite do plano custa R$ 15 por mês. Se compensar mais, o sistema sugere subir de plano.",
    },
    {
      q: "Dá trabalho para começar?",
      a: "Leva uns 10 minutos. Você cadastra serviços, preços e barbeiros e importa os clientes direto da agenda do celular.",
    },
    {
      q: "Posso trocar de plano depois?",
      a: "Pode. Quando a equipe crescer ou você precisar de mais recursos, é só mudar de plano dentro do sistema.",
    },
    {
      q: "O sistema emite nota fiscal?",
      a: "A emissão de NFS-e está nos planos Premium e Rede.",
    },
  ],
  contactCta: { label: "Falar no WhatsApp", href: links.whatsapp },
};

/* ------------------------------------------------------------------ */
/* 9. CTA final                                                        */
/* ------------------------------------------------------------------ */

export const finalCta: FinalCtaContent = {
  eyebrow: "Teste grátis",
  title: "Bora encher essa cadeira?",
  lead: "Em 10 minutos a sua agenda está no ar. Teste 14 dias grátis e veja a diferença já na primeira semana.",
  primaryCta: { label: "Testar 14 dias grátis", href: links.signup },
  secondaryCta: { label: "Falar no WhatsApp", href: links.whatsapp },
  checks: ["14 dias grátis", "Pix automático ou cartão", "Nada é apagado se você parar"],
  image: {
    src: "/images/client.webp",
    alt: "Cliente de barba com o degradê recém-feito",
  },
};

/* ------------------------------------------------------------------ */
/* Rodapé                                                              */
/* ------------------------------------------------------------------ */

export const footer: FooterContent = {
  tagline: "Agenda online, lembrete no WhatsApp e caixa do dia para barbearia.",
  columns: [
    {
      title: "Produto",
      links: [
        { label: "Como funciona", href: "/#como-funciona" },
        { label: "Recursos", href: "/#recursos" },
        { label: "App", href: "/app" },
        { label: "Planos", href: "/#planos" },
        { label: "Perguntas", href: "/#perguntas" },
      ],
    },
    {
      title: "Contato",
      links: [
        { label: "WhatsApp", href: links.whatsapp },
        { label: "Entrar", href: links.login },
      ],
    },
  ],
  legal: "© {ano} Cortaí. Todos os direitos reservados.",
};
