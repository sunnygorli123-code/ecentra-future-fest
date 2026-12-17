import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import afterImg from "@/assets/afterhours.asset.json";
import playImg from "@/assets/play-collage.asset.json";
import { EventDialog } from "@/components/site/EventDialog";
import { Arrow, PlaceholderTag, Reveal, Star } from "@/components/site/motion";
import { COLLECTIONS, type Collection, type FestEvent } from "@/data/fest";

export const Route = createFileRoute("/playground")({
  head: () => ({
    meta: [
      { title: "Playground — ECENTRA 2K27" },
      { name: "description", content: "Three non-technical collections at ECENTRA 2K27: Playground, Afterhours and Fun Edition." },
      { property: "og:title", content: "Playground — ECENTRA 2K27" },
      { property: "og:description", content: "Playground, Afterhours and Fun Edition — three magazines of things to play." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Playground,
});

type Look = { theme: string; title: string; card: string; img?: string; alt?: string };

const LOOKS: Record<Collection["id"], Look> = {
  playground: {
    theme: "theme-voltage",
    title: "font-play text-[clamp(3rem,14vw,11rem)] leading-[0.85]",
    card: "rounded-[1.4rem] border-[3px] border-obsidian bg-cream text-obsidian shadow-hard",
    img: playImg.url,
    alt: "Retro collage of a joystick, roller skate and cassette tape",
  },
  afterhours: {
    theme: "theme-obsidian grain",
    title: "display text-[clamp(2.4rem,11.5vw,9.5rem)] text-primary text-neon animate-flicker",
    card: "border border-primary/60 bg-background",
    img: afterImg.url,
    alt: "Crowd silhouettes in a hazy basement lit by an orange neon tube",
  },
  "fun-edition": {
    theme: "theme-lime",
    title: "font-play text-[clamp(3rem,14vw,11rem)] leading-[0.85]",
    card: "border-[3px] border-obsidian bg-cream text-obsidian shadow-hard",
  },
};

const TILT = ["-rotate-1", "rotate-1", "rotate-2", "-rotate-2"];

function Playground() {
  const [open, setOpen] = useState<FestEvent | null>(null);
  return (
    <>
      {COLLECTIONS.map((c, ci) => {
        const look = LOOKS[c.id];
        const H = ci === 0 ? "h1" : "h2";
        return (
          <section key={c.id} id={c.id} className={`${look.theme} relative isolate overflow-hidden px-5 py-24 sm:px-8 sm:py-32 ${ci === 0 ? "pt-32 sm:pt-44" : ""}`}>
            {c.id === "fun-edition" && <div aria-hidden className="absolute inset-0 -z-10 bg-halftone text-obsidian opacity-20" />}
            {c.id !== "afterhours" && <Star className="absolute top-24 right-4 -z-10 size-28 animate-spin-slow text-cream sm:size-48" />}
            <div className="mx-auto max-w-7xl">
              <div className="flex items-center justify-between border-b border-current pb-3 label-mono">
                <span>{c.issue} — a magazine of its own</span>
                <span>0{ci + 1} / 03</span>
              </div>
              <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
                <H className={`md:col-span-8 ${look.title}`}>{c.title}</H>
                <Reveal className="md:col-span-4">
                  <p className="font-serif text-3xl leading-none italic">{c.strap}</p>
                  <p className="mt-3 leading-snug opacity-85">{c.intro}</p>
                  <PlaceholderTag className="mt-4">Placeholder events</PlaceholderTag>
                </Reveal>
              </div>
              <div className="mt-12 grid gap-6 md:grid-cols-12">
                {look.img && (
                  <Reveal className={`md:col-span-5 ${ci % 2 ? "md:order-2" : ""}`}>
                    <img
                      src={look.img}
                      alt={look.alt}
                      {...(ci === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
                      className={`aspect-square w-full object-cover ${c.id === "playground" ? "-rotate-2 rounded-[1.4rem] border-[3px] border-obsidian shadow-hard" : "border border-primary/60"}`}
                    />
                  </Reveal>
                )}
                <ul className={`grid gap-5 sm:grid-cols-2 ${look.img ? "md:col-span-7" : "md:col-span-12 lg:grid-cols-4"}`}>
                  {c.events.map((e, i) => (
                    <Reveal key={e.id} delay={i * 0.06}>
                      <li className={`group flex h-full flex-col p-5 transition-transform duration-300 hover:rotate-0 ${look.card} ${c.id === "afterhours" ? "" : (TILT[i % 4] ?? "")}`}>
                        <span className="label-mono opacity-70">
                          No. 0{i + 1} · {e.format}
                        </span>
                        <h3 className={`mt-3 ${c.id === "afterhours" ? "display text-2xl" : "font-play text-3xl leading-none"}`}>{e.name}</h3>
                        <p className="mt-3 flex-1 leading-snug opacity-80">{e.blurb}</p>
                        <button
                          type="button"
                          onClick={() => setOpen(e)}
                          className="mt-5 inline-flex items-center gap-2 self-start label-mono underline decoration-2 underline-offset-4"
                        >
                          Explore event<span className="sr-only">: {e.name}</span> <Arrow />
                        </button>
                      </li>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        );
      })}
      <EventDialog event={open} onClose={() => setOpen(null)} />
    </>
  );
}
