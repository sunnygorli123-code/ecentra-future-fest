import { createFileRoute } from "@tanstack/react-router";
import learnImg from "@/assets/learn-studio.asset.json";
import { registerPlaceholder } from "@/components/site/EventDialog";
import { Arrow, PlaceholderTag, Reveal, SplitHeading } from "@/components/site/motion";
import { WORKSHOPS, type Workshop } from "@/data/fest";

export const Route = createFileRoute("/workshops")({
  head: () => ({
    meta: [
      { title: "Workshops — ECENTRA 2K27" },
      { name: "description", content: "Hands-on workshops at ECENTRA 2K27: PCB design, computer vision, creative coding, radio and more." },
      { property: "og:title", content: "Workshops — ECENTRA 2K27" },
      { property: "og:description", content: "Small rooms, real skills. Hands-on workshops at ECENTRA 2K27." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Workshops,
});

const STATUS: Record<Workshop["status"], string> = {
  Open: "bg-lime",
  Waitlist: "bg-voltage",
  "Opening soon": "border border-foreground bg-transparent",
};

function Workshops() {
  return (
    <section className="theme-cream px-5 pt-32 pb-24 sm:px-8 sm:pt-44 sm:pb-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between border-b border-border pb-4 label-mono text-muted-foreground">
          <span>World 03 — Learn</span>
          <span>{WORKSHOPS.length} sessions</span>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
          <SplitHeading
            as="h1"
            text="Workshops"
            className="font-serif text-[clamp(4rem,19vw,16rem)] leading-[0.82] tracking-[-0.04em] italic md:col-span-8"
          />
          <Reveal className="md:col-span-4 md:pb-4">
            <p className="font-serif text-2xl leading-tight">
              Unhurried, hands-on sessions led by people who do this for a living. Seats are deliberately few.
            </p>
            <PlaceholderTag className="mt-4 text-muted-foreground">Placeholder topics & status</PlaceholderTag>
          </Reveal>
        </div>

        <Reveal className="mt-12 aspect-[4/3] overflow-hidden sm:aspect-[21/8]">
          <img src={learnImg.url} alt="Workshop tools arranged on a cream surface" className="size-full object-cover" fetchPriority="high" />
        </Reveal>

        <ul className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {WORKSHOPS.map((w, i) => (
            <Reveal key={w.id} delay={(i % 3) * 0.08}>
              <li className="group flex h-full flex-col">
                <div className="relative aspect-[5/4] overflow-hidden border border-border bg-card">
                  <div aria-hidden className="absolute inset-3 border border-border transition-all duration-700 ease-out-expo group-hover:inset-0" />
                  <div aria-hidden className="absolute top-1/2 left-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-muted transition-transform duration-700 ease-out-expo group-hover:scale-[2.4]" />
                  <span className="absolute inset-0 grid place-items-center font-serif text-6xl italic">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="absolute bottom-4 left-5 label-mono text-[0.58rem] text-muted-foreground">Image placeholder</span>
                </div>
                <div className="mt-5 flex items-center justify-between gap-3 label-mono">
                  <span>{w.topic}</span>
                  <span className="flex items-center gap-2">
                    <span aria-hidden className={`size-2 rounded-full ${STATUS[w.status]}`} />
                    {w.status}
                  </span>
                </div>
                <h2 className="mt-3 font-serif text-4xl leading-none">{w.title}</h2>
                <p className="mt-3 flex-1 leading-snug text-muted-foreground">{w.description}</p>
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <span className="label-mono text-muted-foreground">{w.level}</span>
                  <button
                    type="button"
                    onClick={() => registerPlaceholder(w.title)}
                    className="group/b inline-flex items-center gap-2 label-mono underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
                  >
                    {w.status === "Open" ? "Register" : w.status === "Waitlist" ? "Join waitlist" : "Notify me"}
                    <span className="sr-only">: {w.title}</span> <Arrow />
                  </button>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
