import Image from "next/image";
import type { JSX } from "react";
import { cn } from "@/lib/cn";
import { v2Gallery, type V2PhotoKey } from "../content";
import { v2Photo } from "../photos";
import { V2Heading } from "../components/ui";

/** Editorial layout slots (lg: 12-col grid). Order = reading order. */
const SLOTS: { key: V2PhotoKey; slot: string; position?: string }[] = [
  { key: "razor-shave", slot: "lg:col-span-5 lg:row-span-2 lg:aspect-auto", position: "object-center" },
  { key: "fade-detail", slot: "lg:col-span-4" },
  { key: "beard-trim", slot: "lg:col-span-3" },
  { key: "barber-team", slot: "lg:col-span-7 lg:aspect-[16/9]" },
];

/** "Do balcão à cadeira": photo strip (horizontal scroll on mobile, editorial grid on desktop). Hidden if no photos. */
export function GalleryV2(): JSX.Element | null {
  const items = SLOTS.flatMap((s) => {
    const photo = v2Photo(s.key);
    return photo ? [{ ...s, photo, caption: v2Gallery.captions[s.key as keyof typeof v2Gallery.captions] }] : [];
  });
  if (items.length === 0) return null;

  return (
    <section
      id="galeria"
      aria-labelledby="galeria-title"
      className="relative isolate overflow-hidden bg-espresso py-24 md:py-32"
    >
      <div aria-hidden="true" className="bg-film-grain pointer-events-none absolute inset-0 -z-10 opacity-50" />
      <div className="container-page">
        <V2Heading id="galeria" eyebrow={v2Gallery.eyebrow} title={v2Gallery.title} lead={v2Gallery.lead} />
      </div>

      <ul
        className={cn(
          "mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:thin] md:px-8",
          "lg:container-page lg:grid lg:grid-cols-12 lg:gap-5 lg:overflow-visible lg:pb-0",
        )}
      >
        {items.map(({ key, slot, position, photo, caption }) => (
          <li
            key={key}
            className={cn(
              "group relative aspect-[4/5] w-[78vw] max-w-[340px] shrink-0 snap-start overflow-hidden rounded-[24px] ring-1 ring-cream/10 sm:w-[46vw]",
              "lg:w-auto lg:max-w-none lg:shrink",
              slot,
            )}
          >
            <figure className="h-full">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width:1024px) 40vw, 80vw"
                className={cn(
                  "object-cover sepia-[.15] transition-transform duration-[900ms] motion-safe:group-hover:scale-[1.05]",
                  position ?? "object-center",
                )}
              />
              <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-espresso/85 via-espresso/10 to-transparent" />
              {caption ? (
                <figcaption className="absolute inset-x-5 bottom-5 font-display text-xl italic text-cream">{caption}</figcaption>
              ) : null}
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
