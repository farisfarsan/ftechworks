import { ChartNoAxesCombined, Cpu, GraduationCap, ScanEye, Smartphone, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import JsonLdScript from "@/components/JsonLdScript";
import { FOUNDER_COMPANIES, TEAM_ROLES } from "@/lib/team";
import { SITE_URL } from "@/lib/siteConfig";
import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata(
  "About",
  "A founder-led technology studio: engineers from Jio Platforms, BYJU'S, Netradyne, PathPartner Technology and Alphastream.",
  "/about"
);

const SECTOR_ICONS: Record<(typeof FOUNDER_COMPANIES)[number]["sector"], LucideIcon> = {
  "Digital platforms": Smartphone,
  EdTech: GraduationCap,
  "AI and computer vision": ScanEye,
  "Embedded systems": Cpu,
  "Financial AI": ChartNoAxesCombined,
};

const BELIEFS = [
  {
    title: "Business before technology.",
    body: "We learn how your business works first. Only then do we choose the tools.",
    tone: "bg-ink text-white [&_h3]:text-lime",
  },
  {
    title: "Outcomes, not features.",
    body: "Every build is scoped around what it should change for you, not how much we can add.",
    tone: "bg-surface",
  },
  {
    title: "Done means handed over.",
    body: "Tested, documented, deployed and yours. Then two more weeks of support at no extra charge.",
    tone: "bg-lime",
  },
];

/* Two founders, one project: circles of radius 186 centred at 186 and 414. */
function Venn() {
  return (
    <svg
      viewBox="0 0 600 372"
      role="img"
      aria-label="Two overlapping circles: architecture and strategy, and software and AI. Your project is where they meet."
      className="h-auto w-full overflow-visible"
      textAnchor="middle"
    >
      <g className="venn-l">
        <circle cx="186" cy="186" r="186" className="fill-brand" />
        <g className="fill-white">
          <text x="116" y="182" className="wide text-[23.5px] font-extrabold tracking-[-0.02em]">Architecture</text>
          <text x="116" y="211" className="wide text-[23.5px] font-extrabold tracking-[-0.02em]">and strategy</text>
        </g>
      </g>
      <g className="venn-r">
        <circle cx="414" cy="186" r="186" className="fill-accent" />
        <g className="fill-ink">
          <text x="484" y="182" className="wide text-[23.5px] font-extrabold tracking-[-0.02em]">Software</text>
          <text x="484" y="211" className="wide text-[23.5px] font-extrabold tracking-[-0.02em]">and AI</text>
        </g>
      </g>
      <g className="venn-mid">
        <path d="M300 39A186 186 0 0 1 300 333A186 186 0 0 1 300 39Z" className="fill-lime" />
        <g className="wide fill-ink text-[26px] font-extrabold tracking-[-0.02em]">
          <text x="300" y="182">Your</text>
          <text x="300" y="212">project</text>
        </g>
      </g>
    </svg>
  );
}

export default function AboutPage() {
  return (
    <>
      <JsonLdScript
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}/about` },
          ],
        }}
      />

      <section
        id="intro"
        className="container grid items-center gap-x-14 gap-y-12 pb-[clamp(64px,7vw,104px)] pt-[clamp(36px,5vw,72px)] lg:grid-cols-[1.05fr_1fr]"
      >
        <div>
          <h1 className="wide text-[clamp(34px,9.6vw,56px)] font-extrabold leading-[1.06] tracking-[-0.025em] lg:text-[clamp(40px,4.2vw,60px)]">
            Two brothers.{" "}
            <span className="block">
              <span className="inline-block rounded-[.2em] bg-lime px-[.18em] pb-[.06em]">Big-tech</span> standards.
            </span>
          </h1>
          <p className="lede mt-[clamp(20px,2.2vw,30px)] max-w-[540px]">
            Ftechworks builds websites, apps and AI systems for growing businesses, then helps them get found. You deal
            with the two of us directly, from first call to launch.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/#contact">Talk to the founders</Button>
            <Button href="/work" variant="outline">
              See our work
            </Button>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[600px]">
          <Venn />
          <p className="mt-6 flex items-center justify-center gap-3.5">
            <strong className="wide text-[clamp(36px,3.4vw,48px)] font-extrabold leading-none tracking-[-0.025em]">18+</strong>
            <span className="max-w-[150px] leading-snug">years of combined engineering</span>
          </p>
        </div>
      </section>

      <section className="bg-ink text-white">
        {/* Heading and five companies make six equal cells: 3 x 2, 2 x 3, or one column. */}
        <div className="container section grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[18px]">
          <div className="pb-6 sm:pb-0 sm:pr-4">
            <h2 className="h-section !text-[clamp(30px,2.8vw,40px)]">
              Where our <span className="text-lime">standards</span> come from.
            </h2>
            <p className="mt-4 max-w-[340px] leading-snug text-white/80">
              Our founders have engineered large-scale platforms, AI products and embedded systems at these companies.
            </p>
          </div>
          <ul className="contents">
            {FOUNDER_COMPANIES.map((c) => {
              const Icon = SECTOR_ICONS[c.sector];
              return (
                <li
                  key={c.name}
                  className="group flex items-center gap-4 rounded-3xl bg-white/[.07] transition duration-300 ease-out hover:-translate-y-1.5 hover:bg-lime hover:text-ink motion-reduce:hover:translate-y-0 p-[clamp(18px,2.2vw,32px)] sm:min-h-[clamp(210px,19vw,260px)] sm:flex-col sm:items-start sm:justify-between"
                >
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-lime text-ink transition duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-ink group-hover:text-lime motion-reduce:group-hover:transform-none">
                    <Icon aria-hidden="true" className="h-7 w-7" />
                  </span>
                  <span className="min-w-0">
                    <strong className="wide block text-[clamp(18px,1.5vw,22px)] font-extrabold leading-[1.1] tracking-[-0.02em]">
                      {c.name}
                    </strong>
                    <span className="mt-1.5 block text-white/80 transition-colors duration-300 group-hover:text-ink/80">{c.sector}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="container section">
        <h2 className="h-section max-w-3xl">The team behind your project.</h2>
        <div className="mt-[clamp(28px,3.4vw,48px)] grid gap-[clamp(12px,1.3vw,18px)] lg:grid-cols-3">
          {TEAM_ROLES.map((t, i) => (
            <Reveal
              key={t.role}
              className={`grid gap-9 rounded-3xl p-[clamp(24px,2.4vw,36px)] lg:row-span-2 lg:grid-rows-subgrid ${["bg-brand text-onbrand", "bg-accent", "bg-violet text-white"][i]}`}
            >
              <div>
                <h3 className="wide text-[clamp(20px,1.7vw,24px)] font-extrabold leading-[1.08] tracking-[-0.02em] lg:min-h-[2.16em]">
                  {t.role}
                </h3>
                <p className="mt-4 max-w-[460px] text-lg leading-snug">{t.summary}</p>
              </div>
              <div>
                <h4 className="border-t-2 border-current pt-4 text-lg font-bold leading-snug">{t.services}</h4>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {t.stack.map((e) => (
                    <li key={e} className="rounded-full border-2 border-current px-3.5 py-1 font-semibold">
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-soft">
        <div className="container section">
          <h2 className="h-section max-w-3xl">How we think.</h2>
          {/* Each card sticks a little lower than the last, so they stack as you scroll. */}
          <ul className="mt-[clamp(28px,3.4vw,48px)] grid gap-5">
            {BELIEFS.map((b, i) => (
              <li
                key={b.title}
                className={`sticky flex min-h-[210px] flex-col justify-between gap-6 rounded-3xl p-[clamp(24px,3.4vw,52px)] ${b.tone}`}
                style={{ top: 96 + i * 20 }}
              >
                <h3 className="wide text-[clamp(26px,3.2vw,46px)] [text-wrap:balance] font-extrabold leading-[1.04] tracking-[-0.025em]">
                  {b.title}
                </h3>
                <p className="max-w-[560px] text-[clamp(16px,1.25vw,18px)] leading-snug">{b.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
