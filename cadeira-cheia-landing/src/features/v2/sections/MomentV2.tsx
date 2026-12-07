import fs from "node:fs";
import path from "node:path";
import type { JSX } from "react";
import { TbArrowDown, TbArrowRight } from "react-icons/tb";
import { links } from "@/features/landing/content";
import { V2ButtonLink, V2Checks, V2Eyebrow } from "../components/ui";

const VIDEO = "videos/cta.mp4";

/** Video band right after the hero: the barber checks the phone and welcomes the client. */
export function MomentV2(): JSX.Element | null {
  if (!fs.existsSync(path.join(process.cwd(), "public", VIDEO))) return null;
  return (
    <section
      id="momento"
      aria-labelledby="momento-title"
      className="relative isolate flex min-h-[80svh] items-center overflow-hidden bg-espresso"
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[35%_50%] motion-reduce:hidden"
      >
        <source src={`/${VIDEO}`} type="video/mp4" />
      </video>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#3b1a0b] opacity-35 mix-blend-multiply" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-l from-espresso/95 via-espresso/70 to-espresso/10 max-md:via-espresso/85 max-md:to-espresso/60"
      />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-32 bg-linear-to-b from-espresso to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-linear-to-t from-espresso to-transparent" />
      <div aria-hidden="true" className="bg-film-grain pointer-events-none absolute inset-0 -z-10 opacity-70 mix-blend-overlay" />

      <div className="container-page flex justify-end py-24">
        <div className="max-w-xl">
          <V2Eyebrow>Entre um corte e outro</V2Eyebrow>
          <h2 id="momento-title" className="mt-6 font-display text-display text-cream">
            O celular avisa. Você só recebe o cliente.
          </h2>
          <p className="mt-7 text-lead text-cream/85">
            O cliente agendou pelo link, confirmou no WhatsApp e recebeu o lembrete 2 horas antes. Quando ele chega, o
            horário já está na sua agenda, sem você parar o corte para responder mensagem.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <V2ButtonLink href={links.signup} variant="brass" size="lg" iconRight={<TbArrowRight className="h-5 w-5" />}>
              Testar 14 dias grátis
            </V2ButtonLink>
            <V2ButtonLink href="#como-funciona" variant="glass" size="lg" iconRight={<TbArrowDown className="h-5 w-5" />}>
              Ver como funciona
            </V2ButtonLink>
          </div>
          <V2Checks items={["Sem app para o cliente", "Lembrete 2h antes", "Pronto em 10 minutos"]} className="mt-9" />
        </div>
      </div>
    </section>
  );
}
