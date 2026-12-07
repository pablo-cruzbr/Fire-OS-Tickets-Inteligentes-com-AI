import Image from "next/image";
import type { JSX } from "react";
import { Icon } from "@/components/ui/Icon";
import { features, type Feature } from "@/features/landing/content";
import { cn } from "@/lib/cn";
import { v2Bento, v2MoreFeatures, v2MoreFeaturesTitle, type BentoTile } from "../content";
import { V2Heading } from "../components/ui";
import { v2Photo } from "../photos";

/** A card with a `photoKey` whose file exists becomes a photo tile; otherwise it stays a colour card. */
function withPhoto(tile: BentoTile): BentoTile {
  if (tile.kind !== "card" || !tile.photoKey) return tile;
  const image = v2Photo(tile.photoKey);
  if (!image) return tile;
  return { kind: "photo", feature: tile.feature, image, position: "object-center", span: cn(tile.span, "min-h-[16rem]") };
}

function PlanTag({ feature, tone }: { feature: Feature; tone: "dark" | "light" }): JSX.Element {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[0.6875rem] font-bold uppercase tracking-[0.12em]",
        tone === "dark" ? "bg-cream/10 text-brass ring-1 ring-inset ring-brass/35" : "bg-oxblood/10 text-oxblood ring-1 ring-inset ring-oxblood/25",
      )}
    >
      {features.planLabel[feature.plan]}
    </span>
  );
}

const cardTones = {
  leather: "bg-leather text-cream ring-cream/10 [&_p.body]:text-[#e2cfb3]",
  espresso: "bg-espresso text-cream ring-cream/10 [&_p.body]:text-smoke",
  cream: "bg-[#f8eedd] text-espresso ring-sepia/15 [&_p.body]:text-sepia",
} as const;

function Tile({ tile }: { tile: BentoTile }): JSX.Element {
  const { feature } = tile;
  const base =
    "group relative isolate flex flex-col overflow-hidden rounded-[26px] ring-1 shadow-paper transition-[transform,box-shadow] duration-500 motion-safe:hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgb(59_38_24/.6)]";

  if (tile.kind === "photo") {
    return (
      <li className={cn(base, "justify-end p-6 ring-sepia/15 sm:p-7", tile.span)}>
        <Image
          src={tile.image.src}
          alt={tile.image.alt}
          fill
          sizes="(min-width:1024px) 50vw, (min-width:640px) 50vw, 100vw"
          className={cn(
            "-z-20 object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.04]",
            tile.position,
          )}
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-espresso via-espresso/70 to-espresso/0" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#3b1a0b] opacity-20 mix-blend-multiply" />
        <PlanTag feature={feature} tone="dark" />
        <h3 className="mt-3 max-w-md font-display text-h3 text-cream">{feature.title}</h3>
        <p className="mt-2 max-w-md text-[#e9dcc6]">{feature.text}</p>
      </li>
    );
  }

  const dark = tile.tone !== "cream";
  return (
    <li className={cn(base, "justify-between gap-8 p-6 sm:p-7", cardTones[tile.tone], tile.span)}>
      {tile.tone === "leather" ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full bg-[radial-gradient(closest-side,rgb(217_163_91/.28),transparent)]"
        />
      ) : null}
      <span
        aria-hidden="true"
        className={cn(
          "grid h-12 w-12 place-items-center rounded-2xl ring-1 ring-inset",
          dark ? "bg-brass/12 text-brass ring-brass/30" : "bg-oxblood text-parchment ring-oxblood",
        )}
      >
        <Icon name={feature.icon} className="h-6 w-6" />
      </span>
      <div>
        <PlanTag feature={feature} tone={dark ? "dark" : "light"} />
        <h3 className={cn("mt-3 font-display text-h3", dark ? "text-cream" : "text-espresso")}>{feature.title}</h3>
        <p className="body mt-2">{feature.text}</p>
      </div>
    </li>
  );
}

export function FeaturesBentoV2(): JSX.Element {
  return (
    <section
      id="recursos"
      aria-labelledby="recursos-title"
      className="on-light relative isolate overflow-hidden bg-parchment py-24 text-sepia md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-grain opacity-80"
      />
      <div className="container-page">
        <V2Heading id="recursos" tone="light" align="center" eyebrow={features.eyebrow} title={features.title} lead={features.lead} />

        <ul className="mt-16 grid grid-flow-dense auto-rows-[minmax(15rem,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {v2Bento.map((tile) => (
            <Tile key={tile.feature.title} tile={withPhoto(tile)} />
          ))}
        </ul>

        {v2MoreFeatures.length > 0 ? (
          <div className="mt-14">
            <h3 className="text-center font-sans text-xs font-bold uppercase tracking-[0.22em] text-oxblood">
              {v2MoreFeaturesTitle}
            </h3>
            <ul className="mt-6 grid gap-px overflow-hidden rounded-[22px] bg-sepia/15 ring-1 ring-sepia/15 sm:grid-cols-2 lg:grid-cols-3">
              {v2MoreFeatures.map((f) => (
                <li key={f.title} className="flex gap-4 bg-[#f6ead7] p-6 transition-colors hover:bg-[#fbf3e6]">
                  <Icon name={f.icon} className="mt-0.5 h-6 w-6 text-oxblood" />
                  <div>
                    <p className="font-bold text-espresso">{f.title}</p>
                    <p className="mt-1 text-sm text-sepia">{f.text}</p>
                    <p className="mt-3">
                      <PlanTag feature={f} tone="light" />
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
