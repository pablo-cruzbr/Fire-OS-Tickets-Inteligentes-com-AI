import type { JSX } from "react";
import { TbScissors } from "react-icons/tb";
import { v2Marquee } from "../content";

function Track({ hidden }: { hidden?: boolean }): JSX.Element {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {v2Marquee.map((item) => (
        <li key={item} className="flex shrink-0 items-center">
          <span className="whitespace-nowrap px-6 font-display text-2xl italic text-cream sm:text-3xl">{item}</span>
          <TbScissors aria-hidden="true" className="h-5 w-5 shrink-0 -rotate-90 text-brass" />
        </li>
      ))}
    </ul>
  );
}

/** Ticker strip of real product features. The second copy is decorative (seamless loop). */
export function MarqueeV2(): JSX.Element {
  return (
    <section aria-label="Recursos em destaque" className="relative overflow-hidden border-y border-cream/10 bg-leather">
      <div aria-hidden="true" className="bg-film-grain pointer-events-none absolute inset-0 opacity-60" />
      <div className="group relative flex py-6 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="flex w-max motion-safe:animate-marquee motion-safe:group-hover:[animation-play-state:paused]">
          <Track />
          <Track hidden />
        </div>
      </div>
    </section>
  );
}
