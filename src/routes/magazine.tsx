import { createFileRoute } from "@tanstack/react-router";
import afterImg from "@/assets/afterhours.asset.json";
import magImg from "@/assets/mag-chrome.asset.json";
import playImg from "@/assets/play-collage.asset.json";
import { PlaceholderTag, Reveal, SplitHeading } from "@/components/site/motion";
import { MAG_STORIES } from "@/data/fest";

export const Route = createFileRoute("/magazine")({
  head: () => ({
    meta: [
      { title: "Magazine — ECENTRA 2K27" },
      { name: "description", content: "ECENTRA MAG, Issue 00: essays, field notes and images from beyond the screen." },
      { property: "og:title", content: "Magazine — ECENTRA 2K27" },
      { property: "og:description", content: "Essays, field notes and images from beyond the screen." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Magazine,
});

function Magazine() {
  return (
    <section className="theme-cream overflow-hidden px-5 pt-32 pb-24 sm:px-8 sm:pt-44 sm:pb-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between border-y border-foreground py-3 label-mono">
          <span>ECENTRA MAG</span>
          <span>Issue 00 — Beyond the screen</span>
        </div>
        <SplitHeading as="h1" text="The Mag" className="display mt-6 text-[clamp(4rem,22vw,20rem)] tracking-[-0.07em]" />

        <div className="relative mt-10 grid gap-6 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <img src={magImg.url} alt="Liquid chrome sculpture, the cover of issue 00" fetchPriority="high" className="aspect-[4/5] w-full object-cover" />
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-4 md:col-start-7 md:mt-32">
            <img src={playImg.url} alt="Retro paper collage" loading="lazy" className="aspect-square w-4/5 rotate-3 object-cover shadow-hard md:w-full" />
            <p className="mt-8 font-serif text-3xl leading-[1.05] italic sm:text-4xl">
              “A fest is the one week a campus admits it is made of people, not timetables.”
            </p>
          </Reveal>
          <Reveal delay={0.2} className="-mt-10 ml-auto w-1/2 md:col-span-3 md:col-start-10 md:mt-10 md:w-full">
            <img src={afterImg.url} alt="A hazy basement crowd under neon" loading="lazy" className="aspect-[3/4] w-full -rotate-2 object-cover" />
          </Reveal>
        </div>

        <ol className="mt-20 border-t border-foreground">
          {MAG_STORIES.map((s) => (
            <Reveal key={s.no} y={16}>
              <li className="group grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 gap-y-2 border-b border-foreground py-7 md:grid-cols-[6rem_minmax(0,2fr)_minmax(0,1fr)]">
                <span className="display text-3xl text-outline sm:text-5xl">{s.no}</span>
                <div>
                  <p className="label-mono text-accent">{s.kicker}</p>
                  <h2 className="mt-2 font-serif text-[clamp(2rem,6vw,4.4rem)] leading-[0.95] transition-transform duration-500 ease-out-expo group-hover:translate-x-3">
                    {s.title}
                  </h2>
                </div>
                <p className="col-start-2 leading-snug text-muted-foreground md:col-start-3 md:self-end">{s.dek}</p>
              </li>
            </Reveal>
          ))}
        </ol>
        <PlaceholderTag className="mt-6 text-muted-foreground">Placeholder stories — articles coming soon</PlaceholderTag>
      </div>
    </section>
  );
}
