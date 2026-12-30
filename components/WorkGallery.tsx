"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "website", label: "Websites" },
  { key: "app", label: "Apps" },
  { key: "software", label: "AI and software" },
  { key: "branding", label: "Branding" },
] as const;

type Project = {
  cat: Exclude<(typeof FILTERS)[number]["key"], "all">;
  name: string;
  desc: string;
  /** a page on this site, or the live project */
  href?: string;
  src?: string;
  alt?: string;
  /** how the picture sits in its tile; a plain photo fills it */
  look?: "phones" | "screen" | "posters" | "logo";
  /** which part of a photo to keep when its tile crops it */
  focus?: string;
  /** a screenshot-shaped tile instead of a tall one; a row needs all or none */
  short?: boolean;
  /** width on large screens, in sixths of the row, when everything is shown */
  span: 2 | 3 | 4 | 6;
};

const site = (file: string, name: string, host: string, desc: string): Project => ({
  cat: "website",
  name,
  desc,
  href: `https://${host}/`,
  src: `/website/${file}-site.webp`,
  alt: `Home page of ${name}`,
  short: true,
  span: 2,
});

/* In the order shown. Spans add up to six per row: keep that true when adding or moving a project. */
const PROJECTS: Project[] = [
  { cat: "app", name: "Grytt", desc: "Workout tracking and coaching app for trainers and their clients.", href: "/uiux-app#work", src: "/app/grytt-pair.webp", alt: "Two phones showing the Grytt app", look: "phones", span: 4 },
  { cat: "branding", name: "Samak Restaurant", desc: "Logo, pattern, packaging and signs for a seafood restaurant.", href: "/branding#samak", src: "/branding/samak/sign.webp", alt: "Samak Restaurant illuminated shopfront sign", span: 2 },
  { cat: "branding", name: "Aman", desc: "Logo, shop sign, bags and tags for a clothing brand.", href: "/branding#aman", src: "/branding/aman/sign.webp", alt: "Aman hanging sign in a clothing store", focus: "object-[22%_50%]", span: 2 },
  { cat: "software", name: "Fcare", desc: "Our own clinic software: front desk, appointments, pharmacy and billing.", href: "/dashboards#work", src: "/app/fcare.webp", alt: "Fcare clinic dashboard", look: "screen", span: 4 },
  site("ruwaishad", "Ruwaishad Group", "www.ruwaishad.com", "Heavy equipment, construction and transport in Oman."),
  site("bushra", "Bushra Al Shamal", "www.bushra-alshamal.com", "Contracting and construction materials in Saudi Arabia."),
  site("cfme", "CFME Oman", "cfmeoman.com", "Accounting, recruitment and business support."),
  site("tawazon", "Tawazon", "tawazonoman.com", "Debt recovery, in English and Arabic."),
  site("gulfdox", "GulfDox", "gulfdox.com", "Records management, in English and Arabic."),
  site("morison", "Morison Muscat", "www.morisonmuscat.com", "Audit, tax and consulting in Oman."),
  site("raneem", "Raneem Business Trade", "www.raneembt.com", "Uniforms and cleaning services in Oman."),
  site("compass", "Compass Modern Business", "compassmbspc.com", "Company setup and advice, in English and Arabic."),
  site("grytt", "Grytt website", "www.grytt.club", "Landing page for the Grytt coaching app."),
  { cat: "branding", name: "Sprouts Enterprises", desc: "Logo, colours, business cards and caps for an agriculture company.", href: "/branding#sprouts", src: "/branding/sprouts/logo.webp", alt: "Sprouts Enterprises logo over a green crop field", span: 3 },
  { cat: "branding", name: "Terminus Tours and Travels", desc: "Logo, uniforms, passes and office signs for a travel company.", href: "/branding#terminus", src: "/branding/terminus/logo.webp", alt: "Terminus Tours and Travels logo over a plane above the coast", span: 3 },
  { cat: "branding", name: "Social media posters", desc: "Campaign and festival posters for Stefurn, Clan Auto Dots, Freezeon, Apotec and more.", href: "/branding#social", look: "posters", span: 6 },
  { cat: "app", name: "App landing pages", desc: "Page designs that turn visitors into installs.", src: "/landingpage/landing.avif", alt: "App landing page designs on a laptop", short: true, span: 2 },
  { cat: "software", name: "AI support chatbot", desc: "Answers customers from your own knowledge base.", src: "/chatboat.png", alt: "Chat window next to a friendly robot", short: true, span: 2 },
  { cat: "app", name: "Flatkare", desc: "Rent, repairs and notices for apartment residents and managers.", src: "/app/flat.png", alt: "Flatkare logo", look: "logo", short: true, span: 2 },
];

const POSTERS = ["stefurn-4", "clan-2", "freezeon-3", "apotec-4", "stefurn-2"];
const TILT = ["-rotate-6 translate-y-[6%]", "rotate-3", "-rotate-2 translate-y-[8%]", "rotate-[5deg] translate-y-[2%]", "-rotate-3 translate-y-[7%]"];

const SPAN = { 2: "lg:col-span-2", 3: "lg:col-span-3", 4: "md:col-span-6 lg:col-span-4", 6: "md:col-span-6" };

/* With a filter on, rows are thirds or halves so none is left part empty. */
function filteredSpan(p: Project, i: number, total: number): Project["span"] {
  if (p.look === "posters") return 6;
  if (total % 3 === 0) return 2;
  if (total % 3 === 2) return i < 2 ? 3 : 2;
  return i < 4 ? 3 : 2;
}

function Picture({ p }: { p: Project }) {
  const zoom = "transition-transform duration-500 group-hover:scale-[1.03]";
  if (p.look === "posters")
    return (
      <div className="absolute inset-0 flex items-center justify-center gap-[2%] bg-violet">
        {POSTERS.map((f, i) => (
          <div
            key={f}
            className={cn(
              "relative aspect-square w-[28%] shrink-0 overflow-hidden rounded-[clamp(10px,1.2vw,18px)] shadow-[0_18px_36px_-12px_rgb(0_0_0/.55)] md:w-[17%]",
              i > 2 && "max-md:hidden",
              TILT[i]
            )}
          >
            <Image src={`/branding/social/${f}.webp`} alt="" fill className="object-cover" />
          </div>
        ))}
      </div>
    );
  if (p.look === "phones")
    return (
      <div className="absolute inset-0 bg-accent p-[clamp(18px,2.4vw,36px)]">
        <div className={cn("relative h-full", zoom)}>
          <Image src={p.src!} alt={p.alt!} fill className="object-contain" />
        </div>
      </div>
    );
  if (p.look === "screen")
    return (
      <div className="absolute inset-0 bg-lime pl-[clamp(20px,3.4vw,52px)] pt-[clamp(20px,3.4vw,52px)]">
        <div className="relative h-full overflow-hidden rounded-tl-[clamp(14px,1.4vw,22px)] border-l-[6px] border-t-[6px] border-ink bg-white">
          <Image src={p.src!} alt={p.alt!} fill className={cn("origin-top-left object-cover object-left-top", zoom)} />
        </div>
      </div>
    );
  if (p.look === "logo")
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-surface">
        <Image src={p.src!} alt={p.alt!} width={281} height={78} className={cn("h-auto w-[56%]", zoom)} />
      </div>
    );
  return <Image src={p.src!} alt={p.alt!} fill className={cn("object-cover", p.cat === "website" && "object-top", p.focus, zoom)} />;
}

function Card({ p, span, short }: { p: Project; span: Project["span"]; short?: boolean }) {
  const link = "before:absolute before:inset-0 before:rounded-[clamp(16px,2vw,32px)]";
  return (
    <li className={cn("group relative md:col-span-3", SPAN[span])}>
      <div
        className={cn(
          "relative overflow-hidden rounded-[clamp(16px,2vw,32px)] bg-soft",
          short ? "aspect-[16/10]" : "aspect-[4/3] md:aspect-auto md:h-[clamp(240px,30vw,440px)]"
        )}
      >
        <Picture p={p} />
      </div>
      <div className="mt-5 flex items-start justify-between gap-5">
        <div>
          <h3 className="wide text-[clamp(18px,1.4vw,20px)] font-extrabold leading-tight tracking-[-0.02em]">
            {!p.href ? (
              p.name
            ) : p.href.startsWith("/") ? (
              <Link href={p.href} className={link}>
                {p.name}
              </Link>
            ) : (
              <a href={p.href} target="_blank" rel="noopener" className={link}>
                {p.name}
                <span className="sr-only"> (opens the live site in a new tab)</span>
              </a>
            )}
          </h3>
          <p className="mt-1.5 max-w-[520px] text-muted">{p.desc}</p>
        </div>
        {p.href && (
          <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-colors group-hover:bg-lime group-hover:text-ink">
            <ArrowUpRight />
          </span>
        )}
      </div>
    </li>
  );
}

export default function WorkGallery() {
  const [active, setActive] = useState<(typeof FILTERS)[number]["key"]>("all");
  const shown = PROJECTS.filter((p) => active === "all" || p.cat === active);
  const total = shown.filter((p) => p.look !== "posters").length;

  return (
    <div>
      <div className="mb-[clamp(28px,3.4vw,48px)] flex flex-wrap gap-2.5" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            aria-pressed={active === f.key}
            onClick={() => setActive(f.key)}
            className={cn(
              "min-h-[44px] rounded-full px-5 font-bold transition-colors",
              active === f.key ? "bg-ink text-white" : "bg-surface hover:bg-soft"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>
      <ul className="grid grid-flow-row-dense gap-x-[clamp(16px,2vw,28px)] gap-y-[clamp(36px,4.4vw,64px)] md:grid-cols-6">
        {shown.map((p, i) => (
          <Card key={p.name} p={p} span={active === "all" ? p.span : filteredSpan(p, i, total)} short={active === "all" ? p.short : p.look !== "posters"} />
        ))}
      </ul>
    </div>
  );
}
