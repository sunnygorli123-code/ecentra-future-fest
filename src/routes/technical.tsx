import { Link, createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { EventCard } from "@/components/site/EventCard";
import { EventDialog } from "@/components/site/EventDialog";
import { PlaceholderTag, SplitHeading } from "@/components/site/motion";
import { TECH_CATEGORIES, TECH_EVENTS, type FestEvent } from "@/data/fest";

export const Route = createFileRoute("/technical")({
  validateSearch: (search: Record<string, unknown>): { cat?: string } => {
    const c = search["cat"];
    return typeof c === "string" && c ? { cat: c } : {};
  },
  head: () => ({
    meta: [
      { title: "Technical Events — ECENTRA 2K27" },
      { name: "description", content: "Hackathons, circuit duels, robotics, AI and design challenges at ECENTRA 2K27." },
      { property: "og:title", content: "Technical Events — ECENTRA 2K27" },
      { property: "og:description", content: "Hackathons, circuit duels, robotics, AI and design challenges." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Technical,
});

function Technical() {
  const { cat } = Route.useSearch();
  const active = TECH_CATEGORIES.find((c) => c === cat);
  const [open, setOpen] = useState<FestEvent | null>(null);
  const list = active ? TECH_EVENTS.filter((e) => e.category === active) : TECH_EVENTS;
  const chip =
    "rounded-full border px-4 py-2.5 label-mono transition-colors duration-300 data-[on=true]:border-primary data-[on=true]:bg-primary data-[on=true]:text-primary-foreground data-[on=false]:border-border data-[on=false]:text-foreground/70 data-[on=false]:hover:border-foreground data-[on=false]:hover:text-foreground";

  return (
    <section className="theme-obsidian grain relative isolate overflow-hidden px-5 pt-32 pb-24 sm:px-8 sm:pt-44">
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid text-cream [mask-image:linear-gradient(to_bottom,black,transparent_55%)]" />
      <div aria-hidden className="absolute -top-40 right-0 -z-10 size-[60vmin] rounded-full bg-primary opacity-20 blur-[120px]" />
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between label-mono text-muted-foreground">
          <span>World 01 — Tech</span>
          <span className="text-accent">{String(list.length).padStart(2, "0")} events ▮</span>
        </div>
        <SplitHeading
          as="h1"
          text="Technical"
          className="display mt-5 text-[clamp(2.9rem,15.5vw,15rem)] tracking-[-0.07em]"
          wordClassName="text-metal"
        />
        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl text-lg leading-snug text-foreground/80 sm:text-xl">
            Eight ways to prove it works. Pick a track, read the brief, bring a team.
          </p>
          <PlaceholderTag className="self-start text-muted-foreground">Placeholder event line-up</PlaceholderTag>
        </div>

        <nav aria-label="Filter by category" className="-mx-5 mt-10 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <ul className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
            <li>
              <Link to="/technical" search={{}} resetScroll={false} data-on={!active} aria-current={!active ? "true" : undefined} className={chip}>
                All
              </Link>
            </li>
            {TECH_CATEGORIES.map((c) => (
              <li key={c}>
                <Link
                  to="/technical"
                  search={{ cat: c }}
                  resetScroll={false}
                  data-on={active === c}
                  aria-current={active === c ? "true" : undefined}
                  className={chip}
                >
                  {c}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((e) => (
              <motion.div
                key={e.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <EventCard event={e} index={TECH_EVENTS.indexOf(e)} onOpen={setOpen} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
      <EventDialog event={open} onClose={() => setOpen(null)} />
    </section>
  );
}
