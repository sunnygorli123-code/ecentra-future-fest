import type { FestEvent } from "@/data/fest";
import { Arrow, Poster, Tilt } from "./motion";

export function EventCard({
  event,
  index,
  onOpen,
}: {
  event: FestEvent;
  index: number;
  onOpen: (e: FestEvent) => void;
}) {
  return (
    <Tilt className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden border border-border bg-background transition-colors duration-500 hover:border-primary">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), color-mix(in oklab, var(--voltage) 22%, transparent), transparent 60%)",
          }}
        />
        <Poster index={index} title={event.category} className="aspect-[4/3]" />
        <div className="relative flex flex-1 flex-col p-5">
          <div className="flex items-center justify-between label-mono text-muted-foreground">
            <span className="text-accent">{event.category}</span>
            <span>{event.format}</span>
          </div>
          <h3 className="display mt-4 text-[clamp(1.7rem,7vw,2.5rem)] transition-colors duration-300 group-hover:text-primary">
            {event.name}
          </h3>
          <p className="mt-3 flex-1 leading-snug text-foreground/75">{event.blurb}</p>
          <button
            type="button"
            onClick={() => onOpen(event)}
            className="group/btn relative z-20 mt-6 flex w-full items-center justify-between overflow-hidden border border-foreground/30 px-4 py-3.5 label-mono transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            <span>
              Explore event<span className="sr-only">: {event.name}</span>
            </span>
            <Arrow />
          </button>
        </div>
        <span aria-hidden className="absolute top-0 left-0 z-20 size-3 border-t-2 border-l-2 border-primary opacity-0 transition-opacity group-hover:opacity-100" />
        <span aria-hidden className="absolute right-0 bottom-0 z-20 size-3 border-r-2 border-b-2 border-primary opacity-0 transition-opacity group-hover:opacity-100" />
      </article>
    </Tilt>
  );
}
