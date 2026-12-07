import type { JSX } from "react";
import {
  TbArrowRight,
  TbBrandWhatsapp,
  TbCalendarEvent,
  TbCamera,
  TbMap2,
  TbMessage,
  TbMusic,
  TbSettings,
} from "react-icons/tb";
import { Badge, ButtonLink, CheckList, SectionHeading } from "@/components/ui";
import { PhoneFrame } from "@/features/landing/mocks/PhoneFrame";
import { whiteLabel as s } from "../content";

const otherApps = [
  { icon: TbMessage, label: "Mensagens", tone: "bg-ok text-card" },
  { icon: TbCamera, label: "Câmera", tone: "bg-ink/80 text-card" },
  { icon: TbCalendarEvent, label: "Agenda", tone: "bg-card text-couro ring-1 ring-line" },
  { icon: TbBrandWhatsapp, label: "WhatsApp", tone: "bg-[#25d366] text-card" },
  { icon: TbMap2, label: "Mapas", tone: "bg-poste text-card" },
  { icon: TbMusic, label: "Música", tone: "bg-alerta text-card" },
  { icon: TbSettings, label: "Ajustes", tone: "bg-muted text-card" },
] as const;

function OtherApp({ icon: AppIcon, label, tone }: (typeof otherApps)[number]): JSX.Element {
  return (
    <li className="flex flex-col items-center gap-1 opacity-70">
      <span aria-hidden className={`grid h-[52px] w-[52px] place-items-center rounded-[14px] ${tone}`}>
        <AppIcon className="h-6 w-6" />
      </span>
      <span className="w-full truncate text-center text-[10px] font-semibold text-card/85">{label}</span>
    </li>
  );
}

/** Phone home screen with the shop's own branded app icon among others. */
function HomeScreen(): JSX.Element {
  return (
    <div className="flex h-full flex-col bg-[radial-gradient(ellipse_at_30%_20%,#874029,#2b1a10_70%)] px-5 pb-8 pt-6">
      <ul className="grid grid-cols-4 gap-x-3 gap-y-5">
        {otherApps.slice(0, 5).map((app) => (
          <OtherApp key={app.label} {...app} />
        ))}
        <li className="flex flex-col items-center gap-1">
          <span
            aria-hidden
            className="grid h-[52px] w-[52px] place-items-center rounded-[14px] bg-ambar font-display text-xl text-ink shadow-[0_0_0_3px_rgb(250_243_232/.9),0_10px_24px_-8px_rgb(0_0_0/.6)]"
          >
            {s.appInitials}
          </span>
          <span className="w-full truncate text-center text-[10px] font-bold text-card">{s.appName}</span>
        </li>
        {otherApps.slice(5).map((app) => (
          <OtherApp key={app.label} {...app} />
        ))}
      </ul>
      <div aria-hidden className="mt-auto rounded-[26px] bg-card/15 p-3 backdrop-blur">
        <div className="grid grid-cols-4 gap-3">
          {["bg-ok", "bg-poste", "bg-card", "bg-couro-claro"].map((c) => (
            <span key={c} className={`h-[46px] rounded-[13px] ${c}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function WhiteLabelSection(): JSX.Element {
  return (
    <section
      id="app-com-sua-marca"
      aria-labelledby="app-com-sua-marca-title"
      className="section-y tone-dark relative isolate overflow-hidden bg-madeira text-papel/90"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_70%_at_85%_50%,rgb(224_169_94/.16),transparent_70%)]"
      />
      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
        <div className="flex flex-col items-start">
          <SectionHeading id="app-com-sua-marca" eyebrow={s.eyebrow} title={s.title} lead={s.lead} tone="dark" />
          <CheckList items={s.bullets} tone="dark" className="mt-8" />
          <p className="mt-6 flex max-w-xl flex-wrap items-center gap-2 text-sm text-papel/70">
            <Badge tone="couro">Em breve</Badge>
            {s.note}
          </p>
          <ButtonLink
            href={s.cta.href}
            variant="onDark"
            size="lg"
            className="mt-9"
            iconRight={<TbArrowRight className="h-5 w-5" />}
          >
            {s.cta.label}
          </ButtonLink>
        </div>

        <div className="mx-auto">
          <PhoneFrame label={s.mockLabel} className="ring-1 ring-papel/15">
            <HomeScreen />
          </PhoneFrame>
        </div>
      </div>
    </section>
  );
}
