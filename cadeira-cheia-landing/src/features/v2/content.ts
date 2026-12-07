// Conteúdo exclusivo da Versão 2 (/v2). Fatos, preços e planos vêm de @/features/landing/content.
// Sem depoimentos, sem números de clientes, sem avaliações.

import {
  features,
  finalCta,
  hero,
  links,
  type Cta,
  type Feature,
  type ImageRef,
  type NavItem,
} from "@/features/landing/content";

export type V2Nav = {
  items: NavItem[];
  versionLink: Cta & { short: string };
  login: Cta;
  cta: Cta;
  ctaShort: string;
};

export const v2Nav: V2Nav = {
  items: [
    { label: "Como funciona", href: "#como-funciona" },
    { label: "App", href: "/app" },
    { label: "Recursos", href: "#recursos" },
    { label: "Planos", href: "#planos" },
    { label: "Perguntas", href: "#perguntas" },
  ],
  versionLink: { label: "Ver a versão 1", short: "Versão 1", href: "/v1" },
  login: { label: "Entrar", href: links.login },
  cta: { label: "Testar 14 dias grátis", href: links.signup },
  ctaShort: "Testar grátis",
};

export const v2Hero = {
  eyebrow: "Sistema para barbearia",
  title: hero.title,
  titleHighlight: hero.titleHighlight,
  lead: hero.lead,
  primaryCta: hero.primaryCta,
  secondaryCta: hero.secondaryCta,
  checks: hero.checks,
  scrollCue: "Role para ver",
};

/** Itens do letreiro (marquee). Todos são recursos reais dos planos. */
export const v2Marquee: string[] = [
  "Agenda online",
  "Lembrete no WhatsApp",
  "Confirmação com 1 ou 2",
  "Caixa do dia",
  "Pix automático",
  "Comissão por barbeiro",
  "Ficha do cliente",
  "Lista de espera",
  "Clube de assinatura",
  "Fidelidade e cashback",
  "Sem app para o cliente",
  "Pronto em 10 minutos",
];

export const v2Problem = {
  eyebrow: "O dia a dia sem sistema",
  title: "A tesoura na mão, a cabeça no celular",
  closing: "Cada cadeira vazia é um corte que não volta.",
};

export const v2HowItWorks = {
  spotlightNote: "Demonstração interativa",
};

export const v2Agenda = {
  woodNote: "Do balcão ou do celular",
};

/** Bento de recursos: blocos com foto e blocos de cor, depois a lista do restante. */
export type BentoTile =
  | {
      kind: "photo";
      feature: Feature;
      image: ImageRef;
      position: string;
      span: string;
    }
  | {
      kind: "card";
      feature: Feature;
      tone: "leather" | "espresso" | "cream";
      span: string;
      /** Optional v2 photo; when the file exists the card renders as a photo tile. */
      photoKey?: V2PhotoKey;
    };

const byTitle = (title: string): Feature => {
  const found = features.items.find((f) => f.title === title);
  if (!found) throw new Error(`Recurso não encontrado: ${title}`);
  return found;
};

export const v2Bento: BentoTile[] = [
  {
    kind: "photo",
    feature: byTitle("Agenda e link de agendamento"),
    image: {
      src: "/images/shop.webp",
      alt: "Barbearia com fileira de cadeiras de couro e espelhos",
    },
    position: "object-center",
    span: "sm:col-span-2 lg:col-span-2 lg:row-span-2 min-h-[22rem]",
  },
  {
    kind: "card",
    feature: byTitle("Lembrete no WhatsApp"),
    tone: "leather",
    span: "sm:col-span-2 lg:col-span-2",
  },
  {
    kind: "card",
    feature: byTitle("Caixa do dia"),
    photoKey: "products-shelf",
    tone: "espresso",
    span: "",
  },
  {
    kind: "photo",
    feature: byTitle("Comissão por barbeiro"),
    image: features.image,
    position: "object-center",
    span: "min-h-[16rem]",
  },
  {
    kind: "photo",
    feature: byTitle("Sinal no Pix e lista de espera"),
    image: {
      src: "/images/chair.webp",
      alt: "Cadeira de barbeiro de couro vazia, com a luz do sol entrando pela porta",
    },
    position: "object-[30%_75%]",
    span: "lg:row-span-2 min-h-[20rem]",
  },
  {
    kind: "card",
    feature: byTitle("Ficha do cliente"),
    photoKey: "client-mirror",
    tone: "cream",
    span: "",
  },
  {
    kind: "card",
    feature: byTitle("Relatórios completos"),
    tone: "espresso",
    span: "sm:col-span-2 lg:col-span-2",
  },
  {
    kind: "photo",
    feature: byTitle("Fidelidade e cashback"),
    image: finalCta.image,
    position: "object-[50%_35%]",
    span: "sm:col-span-2 lg:col-span-2 min-h-[16rem]",
  },
  {
    kind: "card",
    feature: byTitle("Clube de assinatura"),
    tone: "leather",
    span: "sm:col-span-2 lg:col-span-1",
  },
];

const inBento = new Set(v2Bento.map((t) => t.feature.title));
export const v2MoreFeatures: Feature[] = features.items.filter((f) => !inBento.has(f.title));
export const v2MoreFeaturesTitle = "E tem mais";

export const v2FinalCta = {
  eyebrow: finalCta.eyebrow,
  title: finalCta.title,
  lead: finalCta.lead,
  primaryCta: finalCta.primaryCta,
  secondaryCta: finalCta.secondaryCta,
  checks: finalCta.checks,
  image: {
    src: "/images/barber-smile.webp",
    alt: "Barbeiro sorrindo ao lado da cadeira na própria barbearia",
  } satisfies ImageRef,
};

export const v2Footer = {
  credits:
    "Fotos: Ten, RDNE Stock project, Damian Barczak e Waves Barbershop (Unsplash e Pexels). Vídeo e imagens do herói e do barbeiro gerados para o projeto.",
};

/* ------------------------------------------------------------------ */
/* Fotos extras da v2 (public/images/v2). Arquivos ausentes são pulados. */
/* ------------------------------------------------------------------ */

export type V2PhotoKey =
  | "razor-shave"
  | "beard-trim"
  | "fade-detail"
  | "interior-warm"
  | "barber-pole"
  | "products-shelf"
  | "barber-team"
  | "client-mirror";

export const v2PhotoAlts: Record<V2PhotoKey, string> = {
  "razor-shave": "Barbeiro tatuado colocando a toalha quente no rosto de um cliente reclinado, à luz âmbar da barbearia",
  "beard-trim": "Barbeiro desenhando a barba de um cliente com a tesoura",
  "fade-detail": "Máquina passando no degradê enquanto o pente levanta o topo do cabelo",
  "interior-warm": "Barbearia iluminada em âmbar, com cadeiras estofadas, luminárias pendentes e prateleiras de frascos",
  "barber-pole": "Poste de barbeiro aceso numa parede marrom",
  "products-shelf": "Frascos âmbar de óleo de barba numa prateleira de madeira",
  "barber-team": "Dois barbeiros trabalhando lado a lado, um deles cuidando da barba de um cliente sorridente",
  "client-mirror": "Cliente sorrindo ao ver o corte novo no espelho de mão, com o barbeiro ao lado",
};

export const v2Gallery = {
  eyebrow: "Do balcão à cadeira",
  title: "Feito para o ritmo da barbearia",
  lead: "Navalha, máquina, pomada e conversa boa. O sistema cuida da agenda para o seu tempo ficar onde importa.",
  captions: {
    "razor-shave": "Barba na navalha",
    "fade-detail": "Degradê no capricho",
    "beard-trim": "Desenho de barba",
    "client-mirror": "Cliente satisfeito volta",
    "products-shelf": "Produtos vendidos no caixa",
    "barber-team": "Equipe com agenda própria",
  } satisfies Partial<Record<V2PhotoKey, string>>,
};
