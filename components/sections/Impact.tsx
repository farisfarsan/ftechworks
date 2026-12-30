import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

/* public/region-dots.svg is 660 x 436: longitude from 30, latitude from 42.
   Pins sit on the same grid, and `label` places the name clear of the lines. */
const pt = (lat: number, lon: number) => ({ x: (lon - 30) * 10, y: (42 - lat) * 10.6 });
const HOME = pt(19, 78);
const PLACES = [
  { name: "India", ...HOME, bend: 0, label: "left-0 top-3 -translate-x-1/2" },
  { name: "UAE", ...pt(24.6, 54.6), bend: -58, label: "bottom-2.5 left-0 -translate-x-[62%]" },
  { name: "Oman", ...pt(21.6, 57.4), bend: 26, label: "left-0 top-3 -translate-x-1/2" },
  { name: "Saudi Arabia", ...pt(24.4, 45), bend: -215, label: "left-0 top-3 -translate-x-[62%]" },
];

// Shown one at a time. `w` is the logo's width in the panel, set so they all look a similar size.
const CLIENTS = [
  { name: "Ruwaishad Group of Companies", file: "ruwaishad", w: 68, desc: "Heavy equipment sales, rental, construction and transport in Oman" },
  { name: "Morison Muscat", file: "morison", w: 72, desc: "Audit, tax and business advisory firm in Oman" },
  { name: "GulfDox", file: "gulfdox", w: 50, desc: "Records storage, scanning and data management in Oman" },
  { name: "Raneem Business Trade", file: "raneem", w: 46, desc: "Uniform manufacturing, cleaning and pest control in Oman" },
  { name: "Compass Modern Business", file: "compass", w: 54, desc: "Company setup, marketing and sales advisory in Oman" },
  { name: "CFME Oman", file: "cfme", w: 50, desc: "Accounting, recruitment and business support in Oman" },
  { name: "Bushra Al Shamal General Contracting", file: "bushra", w: 84, desc: "General contracting and construction materials in Saudi Arabia" },
  { name: "Tawazon", file: "tawazon", w: 66, desc: "Debt recovery for banks and businesses in Oman" },
  { name: "Flatkare", file: "flatkare", w: 50, desc: "Apartment management app for residents and property managers" },
  { name: "Grytt", file: "grytt", w: 28, desc: "Coaching app for personal trainers and their clients" },
];
const SECONDS = 3.5; // per logo; the cycle in globals.css (`logo`) assumes ten logos

export default function Impact() {
  return (
    <section id="impact" className="container section">
      <h2 className="h-section mb-[clamp(28px,3.4vw,48px)]">Our impact at a glance.</h2>
      <div className="grid grid-cols-1 gap-[clamp(12px,1.3vw,18px)] lg:grid-cols-[1.25fr_1fr]">
        <Reveal className="min-w-0">
          <div className="flex h-full flex-col justify-between gap-6 overflow-hidden rounded-3xl bg-ink text-white">
            <div className="p-[clamp(22px,2.8vw,40px)] pb-0">
              <h3 className="wide text-[clamp(24px,2.2vw,32px)] font-extrabold leading-[1.08] tracking-[-0.02em]">
                Four countries. <span className="block text-lime">One team.</span>
              </h3>
              <p className="mt-3 max-w-[460px] text-lg leading-snug text-white/80">
                We work with businesses across India and the Gulf, and take on projects from anywhere.
              </p>
            </div>
            <div className="relative aspect-[660/436]">
              <Image src="/region-dots.svg" alt="Map linking India with the UAE, Oman and Saudi Arabia" fill />
              <svg viewBox="0 0 660 436" aria-hidden="true" className="absolute inset-0 h-full w-full">
                {PLACES.slice(1).map((p) => (
                  <path
                    key={p.name}
                    d={`M${HOME.x} ${HOME.y}Q${(HOME.x + p.x) / 2} ${(HOME.y + p.y) / 2 + p.bend} ${p.x} ${p.y}`}
                    fill="none"
                    className="stroke-lime"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                  />
                ))}
              </svg>
              {PLACES.map((p, i) => (
                <span key={p.name} aria-hidden="true" className="absolute h-0 w-0" style={{ left: `${p.x / 6.6}%`, top: `${p.y / 4.36}%` }}>
                  <span className="ping absolute -left-3.5 -top-3.5 h-7 w-7 rounded-full bg-lime/40" style={{ animationDelay: `${i * 0.6}s` }} />
                  <span className="absolute -left-1.5 -top-1.5 h-3 w-3 rounded-full bg-lime ring-[3px] ring-ink" />
                  <span className={cn("absolute whitespace-nowrap rounded-full bg-ink px-2 py-0.5 text-[clamp(11px,0.95vw,13px)] font-bold leading-tight", p.label)}>
                    {p.name}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal className="min-w-0">
          <div className="flex h-full flex-col justify-between gap-8 rounded-3xl bg-lime p-[clamp(22px,2.8vw,40px)]">
            <div>
              <p className="wide text-[clamp(56px,5vw,72px)] font-extrabold leading-[.95] tracking-[-0.04em]">10+</p>
              <h3 className="mt-2 text-[clamp(16px,1.4vw,20px)] font-bold leading-snug">clients trust us with their business</h3>
            </div>
            <ul className="logo-show min-h-[clamp(290px,24vw,320px)] flex-1 overflow-hidden rounded-2xl bg-white">
              {CLIENTS.map((c, i) => (
                <li key={c.name} style={{ animationDelay: `${i * SECONDS - 0.5}s` }}>
                  <span className="relative block h-[38%]" style={{ width: `${c.w}%` }}>
                    <Image src={`/clients/${c.file}.webp`} alt="" fill loading="eager" className="object-contain" />
                  </span>
                  <span className="block max-w-[340px] px-4 text-center [text-wrap:balance]">
                    <strong className="block font-bold leading-snug">{c.name}</strong>
                    <span className="logo-desc mt-1 block text-[13px] leading-snug text-muted">{c.desc}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
