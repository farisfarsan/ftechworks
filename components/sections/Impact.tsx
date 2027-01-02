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

// `w` is the logo's width in the moving row, set by eye so all ten look the same size.
const CLIENTS = [
  { name: "Ruwaishad Group of Companies", file: "ruwaishad", w: 178 },
  { name: "Morison Muscat", file: "morison", w: 192 },
  { name: "GulfDox", file: "gulfdox", w: 118 },
  { name: "Raneem Business Trade", file: "raneem", w: 100 },
  { name: "Compass Modern Business", file: "compass", w: 130 },
  { name: "CFME Oman", file: "cfme", w: 112 },
  { name: "Bushra Al Shamal General Contracting", file: "bushra", w: 216 },
  { name: "Tawazon", file: "tawazon", w: 184 },
  { name: "Flatkare", file: "flatkare", w: 158 },
  { name: "Grytt", file: "grytt", w: 64 },
];

export default function Impact() {
  return (
    <section id="impact" className="container section">
      <h2 className="h-section mb-[clamp(28px,3.4vw,48px)]">Our impact at a glance.</h2>

      <div className="grid grid-cols-1 gap-[clamp(12px,1.3vw,18px)] xl:grid-cols-[2fr_1fr]">
        <Reveal className="min-w-0">
          <div className="relative h-full overflow-hidden rounded-3xl bg-brand text-onbrand md:min-h-[380px]">
            <div className="relative z-10 p-[clamp(22px,2.8vw,40px)] md:max-w-[390px]">
              <h3 className="text-[clamp(28px,2.9vw,42px)] font-extrabold leading-[1.05] tracking-[-0.025em]">
                Four countries. <span className="block text-soft">One team.</span>
              </h3>
              <p className="mt-4 max-w-[340px] md:max-w-[270px] text-lg leading-snug text-white">
                We work with businesses across India and the Gulf, and take on projects from anywhere.
              </p>
            </div>
            <div className="relative aspect-[660/436] md:absolute md:bottom-0 md:-right-[88px] md:h-full">
              <Image
                src="/region-dots.svg"
                alt="Map linking India with the UAE, Oman and Saudi Arabia"
                fill
                className="md:[mask-image:linear-gradient(90deg,transparent_4%,#000_36%)]"
              />
              <svg viewBox="0 0 660 436" aria-hidden="true" className="absolute inset-0 h-full w-full">
                {PLACES.slice(1).map((p) => (
                  <path
                    key={p.name}
                    d={`M${HOME.x} ${HOME.y}Q${(HOME.x + p.x) / 2} ${(HOME.y + p.y) / 2 + p.bend} ${p.x} ${p.y}`}
                    fill="none"
                    className="stroke-soft"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                  />
                ))}
              </svg>
              {PLACES.map((p, i) => (
                <span key={p.name} aria-hidden="true" className="absolute h-0 w-0" style={{ left: `${p.x / 6.6}%`, top: `${p.y / 4.36}%` }}>
                  <span className="ping absolute -left-3.5 -top-3.5 h-7 w-7 rounded-full bg-soft/40" style={{ animationDelay: `${i * 0.6}s` }} />
                  <span className="absolute -left-1.5 -top-1.5 h-3 w-3 rounded-full bg-soft ring-[3px] ring-brand" />
                  <span className={cn("absolute whitespace-nowrap rounded-full bg-brand px-2 py-0.5 text-[clamp(11px,0.95vw,13px)] font-bold leading-tight", p.label)}>
                    {p.name}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal className="min-w-0">
          <div className="flex h-full flex-col justify-between gap-6 rounded-3xl bg-accent p-[clamp(22px,2.8vw,40px)] md:flex-row md:items-end md:justify-start md:gap-10 xl:flex-col xl:items-start xl:justify-between">
            <p className="text-[clamp(96px,12.5vw,184px)] font-extrabold leading-[.8] tracking-[-0.06em]">10+</p>
            <h3 className="max-w-[260px] text-[clamp(20px,1.9vw,27px)] font-bold leading-[1.2] tracking-[-0.02em] [text-wrap:balance]">
              clients trust us with their business
            </h3>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-[clamp(12px,1.3vw,18px)]">
        {/* The list is drawn twice so the loop has no gap; the copy is hidden from screen readers. */}
        <div className="logo-row overflow-hidden rounded-3xl bg-white py-[clamp(26px,3vw,42px)]">
          <div className="logo-track flex w-max">
            {[0, 1].map((k) => (
              <ul key={k} aria-hidden={k === 1 || undefined} className="flex shrink-0 items-center">
                {CLIENTS.map((c) => (
                  <li key={c.name} className="relative mx-[clamp(22px,2.6vw,38px)] h-[68px] shrink-0" style={{ width: c.w }}>
                    <Image src={`/clients/${c.file}.webp`} alt={k ? "" : c.name} fill loading="eager" className="object-contain" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
