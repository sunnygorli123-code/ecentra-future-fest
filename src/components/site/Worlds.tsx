import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import learnImg from "@/assets/learn-studio.asset.json";
import { Arrow, Reveal, SplitHeading, Star, btnGhost, btnSolid } from "./motion";

function TechWorld() {
  return (
    <section id="tech" className="theme-obsidian grain relative isolate overflow-hidden px-5 py-24 sm:px-8 sm:py-36">
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid text-cream [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-px animate-scan bg-primary shadow-glow" />
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between label-mono text-muted-foreground">
          <span>World 01 / 03</span>
          <span className="text-accent">SYS.READY ▮</span>
        </div>
        <SplitHeading
          text="TECH"
          className="display mt-6 text-[clamp(5.5rem,31vw,26rem)] tracking-[-0.07em]"
          wordClassName="text-metal"
        />
        <div className="mt-8 grid gap-8 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="text-xl leading-snug sm:text-2xl">
              Cold metal, hot irons. Hackathons, circuit duels, robots and research — the hard-edged core of ECENTRA.
            </p>
            <Link to="/technical" className={`${btnSolid} mt-8`}>
              Enter Tech <Arrow />
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-6 md:col-start-7">
            <dl className="grid grid-cols-2 gap-px border border-border bg-border label-mono">
              {[
                ["Tracks", "06"],
                ["Formats", "Solo · Team"],
                ["Mode", "On-ground"],
                ["Status", "Line-up TBA"],
              ].map(([k, v]) => (
                <div key={k} className="bg-background p-4 transition-colors hover:bg-card">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="mt-2 text-base tracking-normal normal-case sm:text-lg">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PlayWorld() {
  const letters = [
    { c: "P", r: "-6deg", cls: "bg-lime text-obsidian" },
    { c: "L", r: "4deg", cls: "bg-cream text-obsidian" },
    { c: "A", r: "-3deg", cls: "bg-obsidian text-lime" },
    { c: "Y", r: "7deg", cls: "bg-cream text-voltage" },
  ];
  return (
    <section id="play" className="theme-voltage relative isolate overflow-hidden px-5 py-24 sm:px-8 sm:py-36">
      <div aria-hidden className="absolute inset-x-0 top-0 h-7 bg-checker text-obsidian" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-7 bg-checker text-obsidian" />
      <Star className="absolute top-16 right-4 size-24 animate-spin-slow text-lime sm:right-16 sm:size-44" />
      <div aria-hidden className="absolute -bottom-10 -left-10 size-56 rounded-full bg-halftone text-obsidian opacity-50" />
      <div className="mx-auto max-w-7xl">
        <p className="label-mono">World 02 / 03 — press start</p>
        <h2 aria-label="PLAY" className="mt-8 flex flex-wrap gap-2 sm:gap-4">
          {letters.map((l, i) => (
            <motion.span
              key={l.c}
              aria-hidden
              initial={{ y: 80, opacity: 0, rotate: 0 }}
              whileInView={{ y: 0, opacity: 1, rotate: l.r }}
              whileHover={{ rotate: "0deg", scale: 1.06 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 160, damping: 12, delay: i * 0.08 }}
              className={`grid aspect-[4/5] w-[20vw] max-w-64 place-items-center rounded-[1.2rem] border-[3px] border-obsidian font-play text-[19vw] leading-none shadow-hard sm:rounded-[2rem] lg:text-[13rem] ${l.cls}`}
            >
              {l.c}
            </motion.span>
          ))}
        </h2>
        <div className="mt-12 grid gap-8 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-6">
            <p className="font-play text-3xl leading-[1.05] sm:text-5xl">
              Games, late nights and gloriously pointless competitions.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-5 md:col-start-8">
            <p className="text-lg leading-snug">
              Three collections — Playground, Afterhours and Fun Edition — each one its own little magazine.
            </p>
            <Link
              to="/playground"
              className="group mt-6 inline-flex items-center gap-3 rounded-full border-[3px] border-obsidian bg-cream px-6 py-3.5 font-play text-xl text-obsidian shadow-hard transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
            >
              Go play <Arrow />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function LearnWorld() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <section id="learn" className="theme-cream relative overflow-hidden px-5 py-24 sm:px-8 sm:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between border-b border-border pb-4 label-mono text-muted-foreground">
          <span>World 03 / 03</span>
          <span>Studio sessions</span>
        </div>
        <div className="mt-10 grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <SplitHeading
              text="Learn"
              className="font-serif text-[clamp(6rem,34vw,24rem)] leading-[0.78] tracking-[-0.04em] italic"
            />
          </div>
          <Reveal className="md:col-span-4 md:col-start-9 md:pb-6">
            <p className="font-serif text-2xl leading-tight sm:text-3xl">
              Small rooms, slow afternoons, people who actually know what they're doing.
            </p>
            <p className="mt-4 text-muted-foreground">
              Hands-on workshops in hardware, vision, radio and creative code. Limited seats by design.
            </p>
            <Link to="/workshops" className={`${btnGhost} mt-8`}>
              See workshops <Arrow />
            </Link>
          </Reveal>
        </div>
        <div ref={ref} className="mt-14 aspect-[4/3] overflow-hidden sm:aspect-[21/9]">
          <motion.img
            src={learnImg.url}
            alt="Workshop tools arranged on a cream surface: soldering iron, circuit board and brass ruler"
            loading="lazy"
            style={{ y, scale: 1.18 }}
            className="size-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export function Worlds() {
  return (
    <>
      <TechWorld />
      <PlayWorld />
      <LearnWorld />
    </>
  );
}
