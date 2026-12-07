# Cadeira Cheia landing — architecture spec (v1.1)

Project root: `cadeira-cheia-landing/`. Next 16.1.6 App Router, React 19.2, Tailwind v4 (`@tailwindcss/postcss`), react-icons 5 (**Tabler `Tb*` set only**), TS strict. `next.config.ts` already sets `images.formats` avif/webp. Do NOT edit package.json/configs or add deps. Do NOT touch `../landing-page` (read it for conventions only).

- **`next/image` `priority` is deprecated in Next 16 → use `preload`.**
- Do not pass `quality` (only 75 allowed without `images.qualities`).
- No i18n, no dark theme, no theme toggle. pt-BR only.

## AMENDMENT v1.1 (overrides §5 Hero and Personas image)
- **Hero = full-bleed background media band** (not a photo in a right column). `<section id="inicio">` is `relative isolate overflow-hidden bg-ink tone-dark min-h-[88svh] flex items-center`.
  - Background layer (`absolute inset-0 -z-10`): if `fs.existsSync(path.join(process.cwd(), "public/videos/hero.mp4"))` (checked in the server component) render `<video autoPlay muted loop playsInline preload="metadata" poster={hero.image.src} aria-hidden className="h-full w-full object-cover motion-reduce:hidden">` with `<source src="/videos/hero.webm" type="video/webm">` (only if that file exists) and `<source src="/videos/hero.mp4" type="video/mp4">`; ALWAYS also render the `next/image` `hero.image` with `fill preload sizes="100vw" className="object-cover object-[65%_50%]"` underneath (it is the poster/fallback and the reduced-motion view).
  - Scrim: `absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/65 to-ink/10` (+ `bg-gradient-to-t from-ink/70` on mobile) so text is AA on any frame.
  - Content: `container-page grid lg:grid-cols-[1.1fr_.9fr] gap-10 items-center py-24`. Left: pole stripe, Eyebrow dark, h1 `text-papel` (highlight `text-[#e8b4b0] italic`), lead `text-papel/85`, CTAs (`onDark` primary lg + secondary ghost `text-papel border border-papel/40`), `CheckList tone="dark" inline`. Right (lg only visible, `hidden lg:block relative h-[420px]`): floating solid cards — `WhatsAppBubble compact message={hero.bubble}` (bottom-left) and the agenda chip card (top-right, `bg-card rounded-tile shadow-card p-3`). On mobile show only the WhatsApp bubble below the CTAs, max-w-[320px].
  - Header sits above the hero normally (sticky papel header); that's fine.
- **Personas image**: if `public/images/barber-smile.webp` exists (fs check), use `{ src: "/images/barber-smile.webp", alt: "Barbeiro sorrindo ao lado da cadeira na própria barbearia" }`, else `personas.image`. Never put a quote/testimonial next to it.
- Photo notes (object-position): hero.webp 1920x1280 barber fading a bearded client's head, subject right → `65% 50%`. chair.webp 1600x2400 portrait, empty vintage leather chair lower-left, sunlit doors → `30% 75%`. tools.webp 1600x1067 tools on black towel → center. client.webp 1200x1832 portrait, bearded man fresh skin fade, face upper-middle → `50% 35%`. shop.webp 1920x1280 bright wide barbershop, row of black leather chairs and mirrors → center. Credits in `public/images/CREDITS.md`; footer must link "Créditos das fotos" → small text listing Unsplash/Pexels photographers (A can hardcode: Michael DeMoya, Ten, RDNE Stock project, Damian Barczak, Waves Barbershop — Unsplash/Pexels).

---

## 0. Ownership (three agents, nobody edits another's files)

| Agent | Owns (creates) |
|---|---|
| **CONTENT** | `src/features/landing/content.ts`, exactly to the contract in §3 |
| **IMPL-A (UI foundation + static sections)** | `src/app/{layout.tsx,page.tsx,globals.css,icon.svg}`, `src/lib/cn.ts`, `src/components/ui/*`, `src/components/brand/Logo.tsx`, `src/components/layout/{Header,MobileMenu,Footer}.tsx`, sections `HeroSection`, `ProblemSection`, `FeaturesSection`, `PersonasSection`, `FaqSection`, `FinalCtaSection` |
| **IMPL-B (interactive + mocks)** | `src/lib/format.ts`, `src/features/landing/mocks/*`, sections `HowItWorksSection`, `AgendaSection`, `PricingSection` |

Cross-imports only via the frozen APIs in §4. If a dependency doesn't exist yet, code against the signature.

## 1. File tree

```
src/
  app/ layout.tsx(A) page.tsx(A) globals.css(A) icon.svg(A)
  lib/ cn.ts(A: export function cn(...c:(string|false|null|undefined)[]):string)  format.ts(B)
  components/
    ui/ index.ts Button.tsx Section.tsx SectionHeading.tsx Badge.tsx CheckList.tsx Icon.tsx VisuallyHidden.tsx   (A)
    brand/Logo.tsx (A)
    layout/ Header.tsx(server) MobileMenu.tsx("use client") Footer.tsx(server)   (A)
  features/landing/
    content.ts (CONTENT)
    sections/ HeroSection(A) ProblemSection(A) HowItWorksSection(B) AgendaSection(B) FeaturesSection(A) PersonasSection(A) PricingSection(B,"use client") FaqSection(A) FinalCtaSection(A)
    mocks/ PhoneFrame.tsx(B) BookingPhone.tsx(B,"use client") WhatsAppBubble.tsx(B, no hooks) AgendaDay.tsx(B)
public/images/ hero.webp chair.webp tools.webp client.webp shop.webp (provided)
public/videos/ hero.mp4 (optional, added later by the user)
```

page.tsx order / ids: 1 Hero `inicio` · 2 Problem `problema` · 3 HowItWorks `como-funciona` · 4 Agenda `agenda` · 5 Features `recursos` · 6 Personas `para-quem` · 7 Pricing `planos` · 8 Faq `perguntas` · 9 FinalCta `teste-gratis`.
Each section: `<section id aria-labelledby="<id>-title">`, h2 `id="<id>-title"`. No testimonials, customer counts, stats or logo walls.

## 2. globals.css (A)

Light only (`color-scheme: light`). Dark bands are just section tones.

```css
@import "tailwindcss";

@theme {
  --color-couro: #7a1b22; --color-couro-claro: #9b2a32; --color-couro-50: #f4e7e5;
  --color-poste: #1f6f8b; --color-poste-50: #e3eff3;
  --color-faixa: #d62828; /* decorative only, never text */
  --color-ok: #2f6b3a; --color-ok-50: #e6efe7;
  --color-alerta: #b3261e; --color-alerta-50: #fbe9e7;
  --color-papel: #f6f2ec; --color-card: #fffdf9; --color-ink: #1d1716; --color-body: #3b3230;
  --color-muted: #6f6460; --color-line: #e4dbd1; --color-line-strong: #d3c6b8;
  --color-wa-bg: #efeae2; --color-wa-bubble: #d9fdd3; --color-wa-head: #075e54;

  --text-hero: clamp(2.5rem, 1.6rem + 3.6vw, 4.5rem); --text-hero--line-height: 1.03; --text-hero--letter-spacing: -0.01em;
  --text-h2: clamp(2rem, 1.45rem + 2.2vw, 3.25rem); --text-h2--line-height: 1.08;
  --text-h3: clamp(1.375rem, 1.2rem + 0.6vw, 1.625rem); --text-h3--line-height: 1.2;
  --text-title: 1.0625rem; --text-title--line-height: 1.35;
  --text-lead: clamp(1.0625rem, 1rem + 0.35vw, 1.25rem); --text-lead--line-height: 1.6;
  --text-eyebrow: 0.8125rem; --text-eyebrow--letter-spacing: 0.12em;
  --text-price: clamp(2.5rem, 2.2rem + 1vw, 3rem); --text-price--line-height: 1;

  --radius-chip: 999px; --radius-btn: 12px; --radius-tile: 14px; --radius-card: 20px; --radius-phone: 40px;

  --shadow-card: 0 1px 2px rgb(29 23 22 / .04), 0 8px 24px -12px rgb(29 23 22 / .16);
  --shadow-lift: 0 2px 4px rgb(29 23 22 / .05), 0 24px 48px -20px rgb(29 23 22 / .28);
  --shadow-phone: 0 0 0 1px rgb(29 23 22 / .08), 0 40px 80px -32px rgb(29 23 22 / .45);

  --animate-fade-up: fade-up .6s cubic-bezier(.22,1,.36,1) both;
  @keyframes fade-up { from { opacity:0; transform:translateY(16px) } to { opacity:1; transform:none } }
}
@theme inline {
  --font-sans: var(--font-manrope), ui-sans-serif, system-ui, sans-serif;
  --font-display: var(--font-dm-serif), Georgia, "Times New Roman", serif;
}
@utility container-page { width:100%; max-width:75rem; margin-inline:auto; padding-inline:20px;
  @media (width >= 48rem){ padding-inline:32px } @media (width >= 64rem){ padding-inline:40px } }
@utility section-y { padding-block:5rem; @media (width >= 48rem){ padding-block:7rem } }
@utility bg-pole { background-image: repeating-linear-gradient(-45deg,
  var(--color-faixa) 0 10px, var(--color-card) 10px 16px, var(--color-poste) 16px 26px, var(--color-card) 26px 32px); }
```

`@layer base`: `html{scroll-behavior:smooth;scroll-padding-top:88px;color-scheme:light}`; `body{@apply bg-papel text-body font-sans antialiased; line-height:1.6}`; `h1,h2,h3{@apply font-display text-ink; font-weight:400; text-wrap:balance}` (**DM Serif Display has only 400 — never bold on display text**); `::selection{background:var(--color-couro-50);color:var(--color-ink)}`; `:focus-visible{outline:2px solid var(--color-poste);outline-offset:3px;border-radius:4px}`; `.tone-dark :focus-visible{outline-color:var(--color-papel)}`; `button:not(:disabled){cursor:pointer}`; reduced-motion block (`html{scroll-behavior:auto}`, `*,::before,::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}`). Note: `.tone-dark h1,.tone-dark h2,.tone-dark h3{color:var(--color-papel)}`.

Typography: h1 `text-hero`; h2 `text-h2`; display card titles `text-h3`; small card titles `font-sans text-title font-bold text-ink`; leads `text-lead text-body`; eyebrow `font-sans text-eyebrow font-bold uppercase text-couro`; fine print `text-sm text-muted`. Mobile-first from 360px; main switch at `lg`. Motion only via `motion-safe:`; no scroll-reveal / JS-hidden content.

## 3. content.ts contract (CONTENT writes these types verbatim, then the data)

Plain `.ts`, no JSX. Every export annotated, e.g. `export const hero: HeroContent = {…}`. pt-BR, "balcão de barbearia" voice. Exact product facts; no invented customer numbers; no testimonials.

```ts
export type IconKey =
  | "calendar" | "link" | "user" | "users" | "whatsapp" | "bell" | "cash" | "percent"
  | "box" | "chart" | "excel" | "clock" | "pix" | "crown" | "gift" | "cashback"
  | "megaphone" | "sparkles" | "receipt" | "store" | "headset" | "scissors" | "chair"
  | "phone" | "notebook" | "check" | "shield" | "import" | "list" | "star";
export type PlanId = "essencial" | "pro" | "premium" | "rede";
export type BookingStatus = "agendado" | "confirmado" | "na-cadeira" | "finalizado" | "faltou";
export type Cta = { label: string; href: string };
export type NavItem = { label: string; href: `#${string}` };
export type ImageRef = { src: `/images/${string}.webp`; alt: string };
export type IconItem = { icon: IconKey; title: string; text: string };
export type WhatsAppMessage = { contactName: string; lines: string[]; time: string; quickReplies?: string[] };
export type SiteContent = { name: "Cadeira Cheia"; title: string; description: string; url: string };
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

export const site: SiteContent; export const links: LinksContent; export const nav: NavContent;
export const hero: HeroContent; export const problem: ProblemContent; export const howItWorks: HowItWorksContent;
export const bookingDemo: BookingDemoContent; export const agenda: AgendaContent; export const features: FeaturesContent;
export const personas: PersonasContent; export const pricing: PricingContent; export const faq: FaqContent;
export const finalCta: FinalCtaContent; export const footer: FooterContent;
```

Field guidance: nav.items 4 (#como-funciona, #recursos, #planos, #perguntas); nav.login "Entrar"; nav.cta "Testar 14 dias grátis"; ctaShort "Testar grátis". hero.checks 3 ("14 dias grátis", "Pix automático ou cartão", "Pronto em 10 minutos"); hero.titleHighlight = exact substring of title (may be ""); agendaChip e.g. "14:30" "Corte · Rafa" "confirmado". problem.pains exactly 3 (horário vazio/falta; caixa e comissão no caderno; WhatsApp no meio do corte); problem.image chair.webp. steps (owner POV): 1 configura em 10 min e importa contatos; 2 divulga o link; 3 cliente agenda e o WhatsApp confirma e lembra 2h antes. bookingDemo: 3–4 services, 3 barbers, 8 times; confirmTemplate placeholders {servico} {barbeiro} {horario} {nome}. agenda.demo: dayStart "09:00" dayEnd "13:00", exactly 3 barbers, all 5 statuses used. features.items 9–12 derived from plans, image tools.webp; planLabel e.g. essencial "Todos os planos", pro "A partir do Pro", premium "Premium e Rede", rede "Rede". personas.items 5, image shop.webp, planPrefix "Plano indicado:". pricing.plans order essencial, pro, premium, rede; monthly 55/99/169/299; highlighted only on pro; highlightBadge "Indicado para equipes"; annualNote "{total} cobrados por ano"; annualSaving "Economia de {valor}"; extraBarber.label "Barbeiro extra: {preco}/mês". Price numbers only in Plan.monthly and extraBarber.price. faq 7–9 items (app/senha? não; lembretes WhatsApp e o que acontece acima do limite; teste 14 dias sem apagar dados; Pix automático ou cartão; anual = 2 meses de desconto; barbeiro extra R$15; importar contatos/onboarding 10 min; trocar de plano; NFS-e no Premium); contactCta → WhatsApp. finalCta.image client.webp. footer.columns 2 ("Produto" anchors, "Contato" WhatsApp + Entrar); legal "© {ano} Cadeira Cheia. Todos os direitos reservados.". links: base `process.env.NEXT_PUBLIC_APP_URL ?? "https://app.cadeiracheia.com.br"` (+ "/cadastro", "/entrar"); whatsapp `"https://wa.me/5511999999999"` with a `// TODO: número real` comment.

## 4. Frozen shared APIs

### 4.1 UI primitives (A)
```ts
// Button.tsx
export type ButtonVariant = "primary" | "secondary" | "ghost" | "onDark";
export type ButtonSize = "md" | "lg";
export function buttonClasses(variant?: ButtonVariant, size?: ButtonSize, className?: string): string;
export function ButtonLink(props: ComponentProps<"a"> & { href: string; variant?: ButtonVariant; size?: ButtonSize; iconRight?: ReactNode }): JSX.Element; // <a>; href starting "https://wa.me" gets target=_blank rel=noopener noreferrer
export function Button(props: ComponentProps<"button"> & { variant?: ButtonVariant; size?: ButtonSize }): JSX.Element; // type="button" default
// variants: primary bg-couro text-card hover:bg-couro-claro; secondary bg-card text-ink border border-line-strong hover:border-ink; ghost text-ink hover:bg-ink/5; onDark bg-papel text-couro hover:bg-card
// sizes: md h-11 px-5 text-sm; lg h-13 px-7 text-base. base: inline-flex items-center justify-center gap-2 rounded-btn font-bold transition-colors
// Section.tsx
export function Section(p: { id: string; tone?: "papel" | "card" | "ink" | "couro"; className?: string; containerClassName?: string; children: ReactNode }): JSX.Element;
// <section id aria-labelledby={`${id}-title`} className="section-y bg-…"><div className="container-page …">children</div></section>; ink/couro add "tone-dark" + text-papel/90
// SectionHeading.tsx
export function SectionHeading(p: { id: string; eyebrow?: string; title: ReactNode; lead?: string; align?: "left" | "center"; tone?: "light" | "dark"; className?: string }): JSX.Element; // always h2 with id `${id}-title`
// Badge.tsx
export type BadgeTone = "neutral" | "couro" | "poste" | "ok" | "alerta";
export function Badge(p: { tone?: BadgeTone; children: ReactNode; className?: string }): JSX.Element;
export function Eyebrow(p: { children: ReactNode; tone?: "light" | "dark" }): JSX.Element;
export const statusTone: Record<BookingStatus, BadgeTone>; // agendado neutral, confirmado poste, na-cadeira couro, finalizado ok, faltou alerta
// CheckList.tsx
export function CheckList(p: { items: string[]; tone?: "light" | "dark"; className?: string; inline?: boolean }): JSX.Element;
// Icon.tsx
export function Icon(p: { name: IconKey; className?: string }): JSX.Element; // aria-hidden; Tb icons
export function IconTile(p: { name: IconKey; tone?: "couro" | "poste" | "ok"; className?: string }): JSX.Element; // 44px rounded-tile bg-*-50
// VisuallyHidden.tsx
export function VisuallyHidden(p: { children: ReactNode; as?: "span" | "legend" | "div" }): JSX.Element;
```
`src/components/ui/index.ts` re-exports all. `BookingStatus`/`IconKey` come from `@/features/landing/content`.

### 4.2 Mocks (B)
```ts
export function WhatsAppBubble(p: { message: WhatsAppMessage; className?: string; compact?: boolean }): JSX.Element; // no hooks; <figure aria-label="Mensagem de WhatsApp de exemplo">; wa-head strip (TbBrandWhatsapp + contactName), wa-bg body, wa-bubble lines, time + TbChecks text-poste, quickReplies as pill spans
export function PhoneFrame(p: { children: ReactNode; label: string; className?: string }): JSX.Element; // w-[300px] max-w-full aspect-[9/19] rounded-phone bg-ink p-2.5 shadow-phone; inner rounded-[32px] bg-card overflow-hidden; notch aria-hidden; outer role="group" aria-label
export function BookingPhone(p: { content: BookingDemoContent; className?: string }): JSX.Element; // "use client"
export function AgendaDay(p: { demo: AgendaContent["demo"]; className?: string }): JSX.Element;
```

### 4.3 Logo (A)
`Logo({ className?, withWordmark = true, tone: "ink" | "papel" = "ink" })`: mark SVG `viewBox="0 0 34 34"` `h-8 w-8`; `<clipPath id={useId()}>` with rect x=11 y=3 w=12 h=28 rx=6; inside clip `#fffdf9` fill + `<g transform="rotate(-35 17 17)">` 3px stripes at 7px pitch alternating `#d62828`/`#1f6f8b`; same rect stroked `currentColor` 1.5 on top. Wordmark `<span className="font-display text-[1.375rem] leading-none">Cadeira Cheia</span>`. `icon.svg`: `#f6f2ec` rounded square rx 8 + same mark, static clipPath id `p`.

## 5. Sections

All server components unless marked. Images: `next/image` `fill` inside a `relative` box with fixed aspect ratio, `object-cover`, pt-BR alt from content, explicit `sizes`. Only hero image gets `preload`.

**Header** (server, reads `nav`): `sticky top-0 z-50 border-b border-line bg-papel/85 backdrop-blur-md`; row `h-16 lg:h-[72px] container-page flex items-center`. Left `<a href="#inicio" aria-label="Cadeira Cheia, início"><Logo/></a>`; center `hidden lg:flex` nav links (`h-11 px-3 text-sm font-semibold text-ink/80 hover:text-couro`, inline-flex items-center); right: `ButtonLink ghost` login (hidden <sm), `ButtonLink primary` cta (label sm+, ctaShort <sm), `<MobileMenu/>` (lg:hidden). The header `<div>` should be `relative` so the menu panel anchors below it.

**MobileMenu** ("use client"): 44×44 toggle with `aria-expanded aria-controls="menu-mobile" aria-label`; TbMenu2/TbX. Panel `#menu-mobile` absolute full-width under header, `bg-card border-b border-line shadow-lift`, links `h-12`, plus login. Closes on link click, Escape (focus back to toggle), resize ≥ lg. Use `hidden` attr when closed.

**Footer** (server): `bg-ink text-papel/80 tone-dark`, top `bg-pole h-2`; grid: Logo tone papel + tagline, 2 link columns; bottom legal with `{ano}` → current year; plus "Fotos: Unsplash e Pexels" credits line (see amendment).

**1. Hero** — see AMENDMENT v1.1.

**2. Problem** (`problema`, tone card, chair.webp): `grid lg:grid-cols-2 gap-12`; image `aspect-[4/3] rounded-card` `object-[30%_75%]`, sizes `(min-width:1024px) 50vw, 100vw`; right: SectionHeading left, 3 pains rows (IconTile couro, h3 `text-title font-sans font-bold`, p), `closing` as `font-display text-h3 text-couro`.

**3. HowItWorks** (B, `como-funciona`, tone papel): `grid lg:grid-cols-[1fr_auto] gap-14 items-center`; left SectionHeading + `<ol>` 3 steps (numbered 48px circle `font-display text-2xl text-couro border border-line-strong`, h3, text; dashed connector aria-hidden). Right `<figure>`: `PhoneFrame label="Demonstração do agendamento online"` > `BookingPhone`, figcaption `demoCaption` (text-sm text-muted text-center). Mobile: phone stacked below, centered.

**BookingPhone** ("use client"): state step 0..4 (service, barber, time, details, done) + serviceId, barberId, time. Header shopName + headerNote, 4-segment progress bar, `stepLabels[current]` visible + sr-only aria-live mirror. 0 service buttons (name, duration, formatBRL(price)) min-h-11 aria-pressed; 1 barber buttons (initials avatar + name); 2 time grid 3 cols, unavailable disabled line-through; 3 two readonly inputs with labels prefilled + primary button; 4 wa-bg panel with WhatsAppBubble from confirmTemplate (placeholders filled), second small bubble with reminder, restart button. Back button (TbChevronLeft aria-label backLabel) on steps 1–3. Selecting advances; focus moves to the new step heading (tabIndex -1). `motion-safe:animate-fade-up` keyed by step. Inner screen `overflow-y-auto`.

**4. Agenda** (B, `agenda`, tone card): `grid lg:grid-cols-[.8fr_1.2fr] gap-12`: SectionHeading + CheckList bullets | AgendaDay. AgendaDay: card `rounded-card border border-line bg-papel shadow-card overflow-x-auto`; header dateLabel + legend (5 Badges); grid `56px repeat(3,minmax(140px,1fr))`, 30-min rows 48px from dayStart to dayEnd; header row initials avatar + name; bookings absolutely placed: top=(start-dayStart)/30*48, height=dur/30*48-4; left border by status, client bold, service, Badge; faltou: line-through text-alerta; na-cadeira: bg-couro-50 + `motion-safe:animate-pulse` dot; empty slots dashed freeLabel; "now" line bg-faixa aria-hidden with nowLabel tag. `<figure aria-label="Exemplo da agenda do dia por barbeiro">`, `<ul>` per column, li text readable. Mobile inner grid `min-w-[520px]` + hint "Arraste para o lado" below sm.

**5. Features** (`recursos`, tone papel, tools.webp): SectionHeading center; grid `sm:grid-cols-2 lg:grid-cols-3 gap-4`; first cell image tile `lg:row-span-2 relative min-h-64 rounded-card overflow-hidden`, sizes `(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw`; cards `bg-card border border-line rounded-card p-6 shadow-card`: IconTile poste, h3, text, Badge planLabel[plan] (neutral for essencial, couro otherwise).

**6. Personas** (`para-quem`, tone card): `grid lg:grid-cols-[.9fr_1.1fr] gap-12`; left `lg:sticky lg:top-24 self-start` SectionHeading + image `aspect-[4/3] rounded-card` sizes `(min-width:1024px) 40vw, 100vw` (see amendment for barber-smile.webp); right 5 persona cards `rounded-card border border-line p-6`: IconTile, h3 + subtitle muted, text, and if plan: planPrefix + plan name from `pricing.plans`.

**7. Pricing** (B, "use client", `planos`, tone papel): billing state default monthly. `<fieldset>` + `<VisuallyHidden as="legend">`, two native radios (`name="billing"` `sr-only peer`) in labels as segmented control (`rounded-chip bg-card border border-line p-1`, checked `bg-ink text-papel`, `min-h-11 px-5`, focus-visible ring via `peer-focus-visible`); annual label has `Badge tone="ok"` annualBadge. sr-only aria-live srMonthly/srAnnual. Cards `grid md:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch`, `flex flex-col rounded-card bg-card border border-line p-6`; highlighted pro `border-2 border-couro shadow-lift relative` + highlightBadge absolute top-center `bg-couro text-card`. Content: name `font-display text-h3`; audience muted; price: monthly `formatBRL(monthly)` `font-display text-price text-ink` + perMonth, monthlyNote; annual `formatBRL(annualPerMonth(monthly))` + perMonth, annualNote {total}=formatBRL(annualTotal), annualSaving {valor}=formatBRL(monthly*2); ButtonLink full width (primary if highlighted else secondary); divider; barbers + reminders bold; includesPrevious muted; CheckList features; support `mt-auto`. Below: extraBarber.label {preco}=formatBRL(15) and `CheckList inline` trialFacts.
Expected: Essencial 45,83 / 550 / 110 · Pro 82,50 / 990 / 198 · Premium 140,83 / 1.690 / 338 · Rede 249,17 / 2.990 / 598.

**format.ts** (B): `formatBRL(v)` Intl pt-BR BRL, minFractionDigits 0 if integer else 2, max 2 (module-scope formatters); `annualPerMonth(m)=Math.round(m*10/12*100)/100`; `annualTotal(m)=m*10`; `fill(tpl, vars)` replaces `{key}`.

**8. Faq** (`perguntas`, tone card): `grid lg:grid-cols-[.8fr_1.2fr] gap-12`; SectionHeading left + contactCta secondary; `<details name="faq" className="group border-b border-line">` with summary `flex min-h-14 items-center justify-between gap-4 py-4 font-bold text-ink list-none [&::-webkit-details-marker]:hidden cursor-pointer` + TbPlus `group-open:rotate-45 motion-safe:transition-transform`; answer split on `\n\n` into `<p className="text-body pb-5">`. Emit FAQPage JSON-LD.

**9. FinalCta** (`teste-gratis`, tone couro, client.webp): `bg-pole h-2` top edge; `grid lg:grid-cols-[1.2fr_.8fr] gap-12 items-center`; Eyebrow dark, h2 papel, lead `text-papel/85`, ButtonLink onDark lg + ghost `text-papel border border-papel/40`, CheckList dark inline; image `aspect-square rounded-card overflow-hidden ring-1 ring-papel/20` `object-[50%_35%]` sizes `(min-width:1024px) 35vw, 100vw`, `max-sm:hidden`.

**layout.tsx**: `DM_Serif_Display({weight:"400",style:["normal","italic"],subsets:["latin"],variable:"--font-dm-serif",display:"swap"})`, `Manrope({subsets:["latin"],variable:"--font-manrope",display:"swap"})`; `<html lang="pt-BR" className=…>`; metadata from `site` (metadataBase, title template "%s · Cadeira Cheia", description, openGraph pt_BR, images ["/images/hero.webp"]); `viewport.themeColor "#f6f2ec"`; body: skip link (`sr-only focus:not-sr-only focus:fixed …` → `#conteudo`), Header, `<main id="conteudo" tabIndex={-1}>`, Footer.

## 6. Accessibility & performance
1. Exactly one h1 (Hero); h2 per section with `<id>-title`; h3 for cards.
2. pt-BR alt on every photo; decorations and all icons `aria-hidden`.
3. Only hero image `preload`; every image has `sizes`; no `quality`.
4. Targets ≥ 44px.
5. Global `:focus-visible`; never outline-none without replacement.
6. `faixa` never for text; text over photos/video only with the scrim (hero) or solid cards.
7. Native-first: details, radios, aria-expanded menu, aria-pressed + live region in BookingPhone. No role="tab".
8. Client components only MobileMenu, BookingPhone, PricingSection.
9. Reduced motion: global kill-switch + `motion-safe:`; hero video hidden under `motion-reduce`.
10. No CLS: fixed aspect ratios, fixed phone size.
11. No testimonials / counts / ratings / popularity claims.
12. Done: `npx tsc --noEmit` and `npm run build` pass, no hydration warnings, keyboard usable, no horizontal scroll at 360px.
