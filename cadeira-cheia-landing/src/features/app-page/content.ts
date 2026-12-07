// Conteúdo da página /app (pt-BR). Fatos do PRD; sem números de clientes, avaliações ou depoimentos.
// Honestidade: o app nativo está no roadmap. Hoje é um app web instalável (PWA) — lojas = "Em breve".

import { links, type BookingStatus, type Cta, type IconKey, type ImageRef, type PlanId } from "@/features/landing/content";

export type AppFeature = { icon: IconKey; title: string; text: string; plan?: PlanId };
export type InstallGuide = { id: "iphone" | "android"; title: string; browser: string; steps: string[] };

export const appMeta = {
  title: "App",
  description:
    "O app do Cortaí: o barbeiro vê a agenda do dia, marca na cadeira e recebe no caixa pelo celular. O cliente agenda em 30 segundos pelo link, sem baixar app e sem senha.",
};

export const appHero = {
  eyebrow: "App do Cortaí",
  title: "A barbearia no celular. Do barbeiro e do cliente.",
  titleHighlight: "Do barbeiro e do cliente.",
  lead:
    "O barbeiro toca a agenda, o caixa e a comissão do celular. O cliente agenda pelo link em 30 segundos, sem baixar nada e sem senha.",
  primaryCta: { label: "Testar 14 dias grátis", href: links.signup } satisfies Cta,
  secondaryCta: { label: "Como instalar", href: "#como-instalar" } satisfies Cta,
  pwaNote: "Hoje funciona como app web: é só adicionar à tela inicial. O app nativo para as lojas está a caminho.",
  storesLabel: "Lojas de aplicativo",
  stores: [
    { id: "apple", name: "App Store", kicker: "Baixar na" },
    { id: "google", name: "Google Play", kicker: "Disponível no" },
  ] as const,
  soonLabel: "Em breve",
};

/** Sample data for the barber's phone screen (mock, not a real shop). */
export const barberScreen = {
  greeting: "Bom dia, Rafael",
  dateLabel: "Sábado, 12 de dezembro",
  notification: { title: "Novo agendamento", text: "Henrique · Corte · 12:30" },
  commissionLabel: "Comissão hoje",
  commissionValue: 57.5,
  commissionPlan: "Pro",
  clientsLabel: "Clientes hoje",
  bookings: [
    { time: "09:00", client: "Lucas", service: "Corte", status: "finalizado" },
    { time: "09:30", client: "André", service: "Corte + barba", status: "finalizado" },
    { time: "11:00", client: "Marcos", service: "Corte", status: "na-cadeira" },
    { time: "12:00", client: "Bruno", service: "Barba", status: "confirmado" },
    { time: "12:30", client: "Henrique", service: "Corte", status: "agendado" },
  ] satisfies { time: string; client: string; service: string; status: BookingStatus }[],
  finishLabel: "Finalizar",
  payLabel: "Receber",
  payMethods: ["Pix", "Dinheiro", "Cartão"],
};

/** Sample data for the client's booking page shown in the hero. */
export const clientScreen = {
  shopName: "Barbearia do Bairro",
  note: "Agende em 30 segundos",
  serviceLabel: "Serviço",
  service: { name: "Corte", duration: "30 min", price: 45 },
  barberLabel: "Barbeiro",
  barbers: [
    { initials: "RA", name: "Rafael", selected: true },
    { initials: "DI", name: "Diego", selected: false },
    { initials: "TH", name: "Thiago", selected: false },
  ],
  timeLabel: "Horário · hoje",
  times: [
    { time: "09:30", available: true },
    { time: "10:00", available: true },
    { time: "10:30", available: false },
    { time: "11:00", available: true },
    { time: "14:00", available: false },
    { time: "14:30", available: true, selected: true },
  ],
  nameLabel: "Seu nome",
  name: "Lucas",
  phoneLabel: "Celular (WhatsApp)",
  phone: "(11) 98765-4321",
  submit: "Confirmar horário",
  footnote: "Sem app e sem senha",
};

export const barberSection = {
  eyebrow: "Para o barbeiro",
  title: "O dia inteiro na palma da mão",
  lead: "Entre um corte e outro, o barbeiro resolve tudo no celular. Sem caderno e sem ficar perguntando no balcão.",
  image: {
    src: "/images/barber-smile.webp",
    alt: "Barbeiro sorrindo com o celular na mão, ao lado da cadeira",
  } satisfies ImageRef,
  planLabel: "A partir do Pro",
  items: [
    {
      icon: "calendar",
      title: "Agenda do dia no celular",
      text: "Abre o app e já vê quem vem, em que horário e qual serviço.",
    },
    {
      icon: "chair",
      title: "Na cadeira e finalizado",
      text: "Um toque marca o cliente na cadeira; outro, finalizado. A agenda da barbearia atualiza na hora.",
    },
    {
      icon: "pix",
      title: "Recebe no caixa",
      text: "Pix, dinheiro ou cartão, lançado ali mesmo. Tudo cai no caixa do dia.",
    },
    {
      icon: "percent",
      title: "Quanto vai receber de comissão",
      text: "O barbeiro acompanha a própria comissão, sem esperar a conta do fim do mês.",
      plan: "pro",
    },
    {
      icon: "bell",
      title: "Aviso de agendamento e cancelamento",
      text: "Notificação quando entra cliente novo ou quando alguém desmarca.",
    },
  ] satisfies AppFeature[],
};

export const clientSection = {
  eyebrow: "Para o cliente",
  title: "Agendar ficou mais fácil que mandar mensagem",
  lead: "O cliente não precisa baixar nada. Abre o link da barbearia, escolhe e pronto.",
  items: [
    {
      icon: "link",
      title: "Agenda em 30 segundos pelo link",
      text: "Sem baixar app e sem criar senha: só nome e celular.",
    },
    {
      icon: "whatsapp",
      title: "Lembrete no WhatsApp 2h antes",
      text: "A mensagem chega sozinha, sem ninguém da barbearia parar o corte para mandar.",
    },
    {
      icon: "check",
      title: "Confirma ou cancela com 1 ou 2",
      text: "Respondeu 2, o horário volta para a agenda na hora e outro cliente pode marcar.",
    },
    {
      icon: "scissors",
      title: "Histórico dos cortes",
      text: "Os cortes anteriores ficam guardados, com data, serviço e barbeiro.",
    },
  ] satisfies AppFeature[],
  phoneLabel: "Demonstração do agendamento pelo link",
  caption: "Toque para testar: é assim que o cliente agenda.",
  reminderTime: "12:30",
};

export const whiteLabel = {
  eyebrow: "Plano Rede",
  title: "App com a sua marca",
  lead:
    "No plano Rede, o app do cliente leva o nome, o logo e as cores da sua barbearia, publicado nas lojas. O cliente instala o app da sua marca, não o nosso.",
  bullets: ["Nome e ícone da sua barbearia", "As cores da sua marca", "Na App Store e no Google Play"],
  note: "A publicação nas lojas chega junto com o app nativo, que está no nosso roadmap.",
  cta: { label: "Ver o plano Rede", href: "/#planos" } satisfies Cta,
  mockLabel: "Exemplo de tela inicial com o app da barbearia",
  appName: "Sua Barbearia",
  appInitials: "SB",
};

export const install = {
  eyebrow: "Como instalar",
  title: "Na tela inicial em menos de um minuto",
  lead:
    "Enquanto o app nativo não chega às lojas, o Cortaí funciona como app web (PWA): ganha ícone na tela inicial e abre em tela cheia, como um app.",
  who: [
    { label: "Barbeiro", text: "abra o endereço de acesso da barbearia e entre com o seu login." },
    { label: "Cliente", text: "abra o link de agendamento que a barbearia enviou." },
  ],
  guides: [
    {
      id: "iphone",
      title: "iPhone",
      browser: "Safari",
      steps: [
        "Abra o link no Safari.",
        "Toque em Compartilhar, o quadrado com a seta para cima.",
        "Toque em “Adicionar à Tela de Início”.",
        "Confirme em “Adicionar”. O ícone aparece na tela inicial.",
      ],
    },
    {
      id: "android",
      title: "Android",
      browser: "Chrome",
      steps: [
        "Abra o link no Chrome.",
        "Toque no menu, os três pontinhos no canto de cima.",
        "Toque em “Instalar app” (em alguns celulares, “Adicionar à tela inicial”).",
        "Confirme em “Instalar”. O ícone aparece na tela inicial.",
      ],
    },
  ] satisfies InstallGuide[],
};

export const appCta = {
  eyebrow: "Teste grátis",
  title: "Coloque a barbearia no celular hoje",
  lead: "Cadastre a barbearia, divulgue o link e o app já funciona para a equipe e para os clientes. 14 dias grátis.",
  primaryCta: { label: "Testar 14 dias grátis", href: links.signup } satisfies Cta,
  secondaryCta: { label: "Ver planos", href: "/#planos" } satisfies Cta,
  checks: ["14 dias grátis", "Sem baixar nada", "Funciona no iPhone e no Android"],
  image: { src: "/images/client.webp", alt: "Cliente de barba com o degradê recém-feito" } satisfies ImageRef,
};
