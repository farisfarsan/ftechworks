import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

/* Live sites only: every card opens the real thing. Screenshots are 1280x800 captures of each home page. */
const SITES = [
  { file: "ruwaishad", name: "Ruwaishad Group", host: "www.ruwaishad.com", desc: "Heavy equipment, construction and transport in Oman, with a page for every brand and division." },
  { file: "bushra", name: "Bushra Al Shamal", host: "www.bushra-alshamal.com", desc: "General contracting and construction materials supply in Saudi Arabia." },
  { file: "cfme", name: "CFME Oman", host: "cfmeoman.com", desc: "Accounting, recruitment and business support, built around a free consultation." },
  { file: "tawazon", name: "Tawazon", host: "tawazonoman.com", desc: "Debt recovery in English and Arabic, with a client login and free consultation." },
  { file: "gulfdox", name: "GulfDox", host: "gulfdox.com", desc: "Records management in English and Arabic, with a quote request flow." },
  { file: "morison", name: "Morison Muscat", host: "www.morisonmuscat.com", desc: "Audit, tax and consulting services for an advisory firm in Oman." },
  { file: "raneem", name: "Raneem Business Trade", host: "www.raneembt.com", desc: "Two clear paths, uniforms and cleaning, with one-tap WhatsApp contact." },
  { file: "compass", name: "Compass Modern Business", host: "compassmbspc.com", desc: "Company setup and advisory in English and Arabic." },
  { file: "grytt", name: "Grytt", host: "www.grytt.club", desc: "Landing page for a coaching app made for personal trainers." },
];

export default function WebWork() {
  return (
    <section id="work" className="container pb-[clamp(64px,8vw,120px)]">
      <h2 className="wide text-[clamp(34px,3.7vw,54px)] font-extrabold leading-[1.06] tracking-[-0.03em]">Websites we&apos;ve built.</h2>
      <ul className="mt-[clamp(28px,4vw,56px)] grid gap-x-[clamp(16px,2vw,28px)] gap-y-[clamp(36px,4.4vw,64px)] md:grid-cols-2 lg:grid-cols-3">
        {SITES.map((s) => (
          <li key={s.file} className="group relative">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[clamp(16px,2vw,32px)] bg-soft">
              <Image
                src={`/website/${s.file}-site.webp`}
                alt={`${s.name} website home page`}
                fill
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="mt-5 flex items-start justify-between gap-5">
              <div>
                <h3 className="wide text-[clamp(18px,1.4vw,20px)] font-extrabold leading-tight tracking-[-0.02em]">
                  <a href={`https://${s.host}/`} target="_blank" rel="noopener" className="before:absolute before:inset-0 before:rounded-[clamp(16px,2vw,32px)]">
                    {s.name}
                    <span className="sr-only"> (opens the live site in a new tab)</span>
                  </a>
                </h3>
                <p className="mt-1.5 max-w-[520px] text-muted">{s.desc}</p>
              </div>
              <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-colors group-hover:bg-lime group-hover:text-ink">
                <ArrowUpRight />
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
