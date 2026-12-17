import { ClientOnly, Link, createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import magImg from "@/assets/mag-chrome.asset.json";
import { EventDialog } from "@/components/site/EventDialog";
import { EventCard } from "@/components/site/EventCard";
import { Worlds } from "@/components/site/Worlds";
import { Arrow, Marquee, PlaceholderTag, Reveal, SplitHeading, Star, btnGhost, btnSolid } from "@/components/site/motion";
import { COLLECTIONS, TECH_EVENTS, WORKSHOPS, type FestEvent } from "@/data/fest";

const HeroScene = lazy(() => import("@/components/site/HeroScene"));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ECENTRA 2K27 — Beyond the Screen" },
      {
        name: "description",
        content: "ECENTRA 2K27: a futuristic fest in three worlds — Tech, Play and Learn. Step beyond the screen.",
      },
      { property: "og:title", content: "ECENTRA 2K27 — Beyond the Screen" },
      {
        property: "og:description",
        content: "A futuristic fest in three worlds — Tech, Play and Learn. Step beyond the screen.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const INTRO_KEY = "ecentra-intro-seen";
const INTRO_MS = 3200;
const INTRO_WORDS = ["Calibrating", "Tech", "Play", "Learn", "Beyond"];

function Intro({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / INTRO_MS, 1);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else onDone();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);
  const word = INTRO_WORDS[Math.min(Math.floor(n / 20), INTRO_WORDS.length - 1)];

  return (
    <motion.div
      className="theme-obsidian grain fixed inset-0 z-[70] flex flex-col justify-between overflow-hidden p-5 sm:p-8"
      exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
      initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div aria-hidden className="absolute top-1/2 left-1/2 size-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary opacity-25 blur-[90px]" />
      <div className="relative flex items-start justify-between label-mono">
        <span>ECENTRA 2K27</span>
        <span className="text-muted-foreground">Beyond the screen.</span>
      </div>
      <div className="relative">
        <p className="label-mono text-accent">{word} ▮</p>
        <p aria-hidden className="display text-[34vw] leading-[0.8] tabular-nums text-outline sm:text-[24vw]">
          {String(n).padStart(3, "0")}
        </p>
      </div>
      <div className="relative flex items-end justify-between gap-6">
        <div className="h-px flex-1 bg-border">
          <div className="h-px bg-primary shadow-glow" style={{ width: `${n}%` }} />
        </div>
        <button
          type="button"
          onClick={onDone}
          className="shrink-0 rounded-full border border-foreground/50 px-5 py-3 label-mono text-foreground transition-colors hover:bg-foreground hover:text-background"
        >
          Skip intro →
        </button>
      </div>
    </motion.div>
  );
}

function Hero({ live }: { live: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const letters = "ECENTRA".split("");

  return (
    <section ref={ref} className="theme-obsidian grain relative isolate flex h-svh min-h-[620px] flex-col overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid text-cream opacity-60 [mask-image:radial-gradient(ellipse_at_60%_40%,black,transparent_70%)]" />
      <div aria-hidden className="absolute top-[18%] left-1/2 -z-10 size-[80vmin] -translate-x-1/2 rounded-full bg-primary opacity-20 blur-[110px] md:left-[68%]" />
      <div aria-hidden className="absolute bottom-0 left-0 -z-10 size-[50vmin] rounded-full bg-accent opacity-10 blur-[100px]" />

      <div className="absolute inset-0 -z-10">
        <ClientOnly fallback={null}>
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </ClientOnly>
      </div>

      <motion.div
        style={{ opacity: fade }}
        className="pointer-events-none relative mt-24 flex items-start justify-between gap-4 px-5 label-mono sm:mt-28 sm:px-8"
      >
        <span className="max-w-[9rem] text-muted-foreground sm:max-w-none">
          The fest of electronics
          <br />& communication
        </span>
        <span className="pointer-events-auto text-right">
          <PlaceholderTag className="text-accent">Dates to be announced</PlaceholderTag>
        </span>
      </motion.div>

      <motion.div style={{ y: titleY }} className="relative mt-auto px-4 pb-6 sm:px-8 sm:pb-10">
        <h1 aria-label="ECENTRA 2K27" className="display mix-blend-difference">
          <span aria-hidden className="block overflow-hidden text-[16.6vw] leading-[0.84] md:text-[13.4vw]">
            {letters.map((l, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ y: "110%" }}
                animate={{ y: live ? "0%" : "110%" }}
                transition={{ duration: 1.1, delay: 0.1 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                {l}
              </motion.span>
            ))}
          </span>
          <span aria-hidden className="mt-1 flex items-end gap-3 overflow-hidden sm:gap-6">
            <motion.span
              className="inline-block text-[16.6vw] leading-[0.84] text-primary text-outline md:text-[13.4vw]"
              initial={{ y: "110%" }}
              animate={{ y: live ? "0%" : "110%" }}
              transition={{ duration: 1.1, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              2K27
            </motion.span>
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: live ? 1 : 0, y: live ? 0 : 20 }}
          transition={{ duration: 0.9, delay: 0.9 }}
          className="mt-5 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
        >
          <p className="font-serif text-[1.7rem] leading-none italic sm:text-4xl">
            Beyond the screen<span className="text-primary">.</span>
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/explore" className={btnSolid}>
              Enter the fest <Arrow />
            </Link>
            <Link to="/schedule" className={btnGhost}>
              Schedule
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Manifesto() {
  return (
    <section className="theme-cream px-5 py-24 sm:px-8 sm:py-36">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-12">
        <p className="label-mono text-muted-foreground md:col-span-3">( Manifesto )</p>
        <div className="md:col-span-9">
          <SplitHeading
            text="We spend our lives looking into glass. For a few days, ECENTRA turns it into a door — and everything on the other side is loud, physical and built by hand."
            className="font-serif text-[clamp(2rem,6.2vw,5.2rem)] leading-[1.02] tracking-[-0.02em]"
          />
          <div className="mt-14 grid grid-cols-3 gap-4 border-t border-border pt-6">
            {[
              [String(TECH_EVENTS.length).padStart(2, "0"), "Technical events"],
              [String(COLLECTIONS.reduce((a, c) => a + c.events.length, 0)), "Things to play"],
              [String(WORKSHOPS.length).padStart(2, "0"), "Workshops"],
            ].map(([n, l], i) => (
              <Reveal key={l} delay={i * 0.08}>
                <p className="display text-[clamp(2.4rem,9vw,6rem)]">{n}</p>
                <p className="mt-2 label-mono text-muted-foreground">{l}</p>
              </Reveal>
            ))}
          </div>
          <PlaceholderTag className="mt-6 text-muted-foreground">Counts reflect this demo's placeholder line-up</PlaceholderTag>
        </div>
      </div>
    </section>
  );
}

function Featured() {
  const [active, setActive] = useState<FestEvent | null>(null);
  return (
    <section className="theme-obsidian px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label-mono text-accent">Selected — Technical</p>
            <SplitHeading text="On the bench" className="display mt-4 text-[clamp(2.6rem,10vw,7.5rem)]" />
          </div>
          <Link to="/technical" className={btnGhost}>
            All technical events <Arrow />
          </Link>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TECH_EVENTS.slice(0, 3).map((e, i) => (
            <Reveal key={e.id} delay={i * 0.08}>
              <EventCard event={e} index={i} onOpen={setActive} />
            </Reveal>
          ))}
        </div>
      </div>
      <EventDialog event={active} onClose={() => setActive(null)} />
    </section>
  );
}

function MagTeaser() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);
  const rot = useTransform(scrollYProgress, [0, 1], [-5, 4]);
  return (
    <section ref={ref} className="theme-cream relative overflow-hidden px-5 py-24 sm:px-8 sm:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-12">
        <div className="relative z-10 md:col-span-7">
          <p className="label-mono text-muted-foreground">The digital magazine — Issue 00</p>
          <h2 className="display mt-5 text-[clamp(3.4rem,15vw,12rem)]">
            Read
            <br />
            <span className="font-serif font-normal tracking-[-0.03em] normal-case italic text-accent">between</span>
            <br />
            the pixels
          </h2>
          <Link to="/magazine" className={`${btnSolid} mt-8`}>
            Open the magazine <Arrow />
          </Link>
        </div>
        <motion.div style={{ y, rotate: rot }} className="relative mx-auto w-[78%] max-w-sm md:col-span-5 md:w-full">
          <img src={magImg.url} alt="Liquid chrome sculpture lit in orange and lime, the magazine cover" loading="lazy" className="aspect-[4/5] w-full object-cover shadow-hard" />
          <span className="absolute top-3 left-3 label-mono text-cream">ECENTRA MAG</span>
          <span className="display absolute right-3 bottom-2 text-5xl text-cream">00</span>
          <Star className="absolute -top-8 -right-8 size-20 animate-spin-slow text-accent" />
        </motion.div>
      </div>
    </section>
  );
}

function Index() {
  const [showIntro, setShowIntro] = useState(true);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const seen = window.sessionStorage.getItem(INTRO_KEY) === "1";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced) {
      setShowIntro(false);
      setLive(true);
    }
  }, []);

  const finish = useCallback(() => {
    window.sessionStorage.setItem(INTRO_KEY, "1");
    setShowIntro(false);
    setLive(true);
  }, []);

  return (
    <>
      <AnimatePresence>{showIntro && <Intro onDone={finish} />}</AnimatePresence>
      <Hero live={live} />
      <Marquee className="theme-voltage border-y border-obsidian py-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <span key={i} className="flex items-center gap-5 pr-5 display text-xl sm:text-3xl">
            Tech <Star className="size-5" /> Play <Star className="size-5" /> Learn <Star className="size-5" />
            <span className="font-serif font-normal normal-case italic">beyond the screen</span> <Star className="size-5" />
          </span>
        ))}
      </Marquee>
      <Manifesto />
      <Worlds />
      <Featured />
      <MagTeaser />
    </>
  );
}
