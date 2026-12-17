import { Link } from "@tanstack/react-router";
import { NAV } from "@/data/fest";
import { Marquee, PlaceholderTag, Star } from "./motion";

const SOCIALS = ["Instagram", "LinkedIn", "YouTube", "X / Twitter"];

export function SiteFooter() {
  return (
    <footer className="theme-obsidian grain relative overflow-hidden">
      <Marquee className="border-y border-border py-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i} className="flex items-center gap-6 pr-6 display text-2xl sm:text-4xl">
            Beyond the screen <Star className="size-5 text-primary sm:size-7" /> <span className="text-outline">See you there</span>
            <Star className="size-5 text-accent sm:size-7" />
          </span>
        ))}
      </Marquee>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-16 pb-10 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="label-mono text-muted-foreground">The annual fest of electronics & communication</p>
          <p className="mt-4 font-serif text-4xl leading-[1.02] sm:text-5xl">
            Three worlds, one campus, <em className="text-primary">no screens required.</em>
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group mt-8 inline-flex items-center gap-3 rounded-full border border-foreground/35 px-5 py-3 label-mono transition-colors hover:bg-foreground hover:text-background"
          >
            <span aria-hidden className="transition-transform duration-300 group-hover:-translate-y-1">↑</span> Back to top
          </button>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <p className="label-mono text-muted-foreground">Navigate</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 md:grid-cols-1">
            {[...NAV, { to: "/magazine", label: "Magazine" } as const].map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="text-lg transition-colors hover:text-primary">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <p className="label-mono text-muted-foreground">Follow</p>
          <ul className="mt-4 space-y-2">
            {SOCIALS.map((s) => (
              <li key={s}>
                <a href="#" title="Placeholder link — add the official handle" className="group inline-flex items-center gap-2 text-lg transition-colors hover:text-accent">
                  {s} <span aria-hidden className="text-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                </a>
              </li>
            ))}
          </ul>
          <PlaceholderTag className="mt-4 text-muted-foreground">Links are placeholders</PlaceholderTag>
        </div>

        <div className="md:col-span-2">
          <p className="label-mono text-muted-foreground">Contact</p>
          <ul className="mt-4 space-y-3 text-sm leading-snug text-foreground/85">
            <li>
              <span className="block label-mono text-[0.58rem] text-muted-foreground">Email</span>
              hello@your-fest.example
            </li>
            <li>
              <span className="block label-mono text-[0.58rem] text-muted-foreground">Phone</span>
              +00 00000 00000
            </li>
            <li>
              <span className="block label-mono text-[0.58rem] text-muted-foreground">Venue</span>
              Campus address goes here
            </li>
          </ul>
          <PlaceholderTag className="mt-4 text-muted-foreground">Contact placeholders</PlaceholderTag>
        </div>
      </div>

      <div aria-hidden className="display px-2 text-center text-[19.5vw] leading-[0.75] text-outline opacity-40 select-none">
        ECENTRA
      </div>

      <div className="relative z-10 flex flex-col gap-2 border-t border-border px-5 py-5 label-mono text-[0.6rem] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <span>© ECENTRA 2K27 — Demo site with placeholder content</span>
        <span>Dates, events & sponsors to be announced</span>
      </div>
    </footer>
  );
}
