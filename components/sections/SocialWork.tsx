import Image from "next/image";
import { cn } from "@/lib/utils";

/* Every poster, on the client's own colour. `size` sets how many fit on a desktop row: five, four or three. */
const BRANDS = [
  { file: "stefurn", name: "Stefurn", kind: "Steel doors and windows", tone: "bg-[#1f3350] text-white", posters: [4, 2, 1, 3, 5, 6, 7, 8, 9, 10], size: "lg:w-[18.1%]" },
  { file: "clan", name: "Clan Auto Dots", kind: "Car spare parts", tone: "bg-[#b5161d] text-white", posters: [2, 3, 1, 9, 4, 5, 7, 6, 8], size: "lg:w-[18.1%]" },
  { file: "freezeon", name: "Freezeon", kind: "Commercial refrigeration", tone: "bg-[#a5e2f4]", posters: [3, 1, 5, 2, 4, 10, 9, 6, 7, 8, 11], size: "lg:w-[21.9%]" },
  { file: "apotec", name: "Apotec", kind: "Construction chemicals", tone: "bg-[#0d6a66] text-white", posters: [4, 2, 1, 3, 6, 5, 7, 8, 9, 10, 11], size: "lg:w-[21.9%]" },
  { file: "gulf", name: "Gulf campaigns", kind: "Logistics, moving and business services", tone: "bg-ink text-white", posters: [1, 2, 4, 3, 5, 6], size: "lg:w-[25%]" },
];
// Each poster's own tilt and drop, so a row looks scattered by hand. Kept small enough not to overlap.
const SCATTER = [
  "-rotate-[5deg] lg:mt-[3.2vw]",
  "rotate-[3deg] lg:mt-0",
  "-rotate-[2deg] lg:mt-[4.4vw]",
  "rotate-[4deg] lg:mt-[.6vw]",
  "-rotate-[4deg] lg:mt-[3.4vw]",
];
const CURVE = "clamp(28px,3.6vw,56px)";

/* One full-width band per brand with its posters scattered over it, none covering
   another. Below lg they become one row to swipe. */
export default function SocialWork() {
  return (
    <section id="social">
      <div className="container">
        <h2 className="wide text-[8.4vw] font-extrabold leading-[1.08] tracking-[-0.03em] md:text-[clamp(36px,3.7vw,54px)]">
          Social media that <br className="max-md:hidden" />
          looks like the brand.
        </h2>
      </div>
      <div className="mt-[clamp(32px,4vw,56px)]">
        {BRANDS.map((b, i) => {
          const last = i === BRANDS.length - 1;
          return (
            <article
              key={b.file}
              style={{
                borderRadius: `${CURVE} ${CURVE} 0 0`,
                marginTop: i ? `calc(-1 * ${CURVE})` : undefined,
                paddingBottom: last ? undefined : `calc(clamp(36px,4.4vw,70px) + ${CURVE})`,
              }}
              className={cn("relative py-[clamp(36px,4.4vw,70px)]", b.tone)}
            >
              <div className="container flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
                <h3 className="wide text-[clamp(30px,3.35vw,48px)] font-extrabold leading-none tracking-[-0.035em]">{b.name}</h3>
                <p className="text-lg md:pb-1.5 md:text-xl">{b.kind}</p>
              </div>
              <ul
                tabIndex={0}
                aria-label={`${b.name} posters`}
                className="mx-auto flex max-w-[1640px] snap-x snap-mandatory items-start gap-[26px] px-[34px] py-[clamp(28px,3vw,46px)] max-lg:scroll-px-[34px] max-lg:overflow-x-auto max-lg:[scrollbar-width:none] lg:flex-wrap lg:justify-center lg:gap-x-[min(1.7vw,28px)] lg:gap-y-[min(2.2vw,36px)] lg:px-[2.4vw]"
              >
                {b.posters.map((n, k) => (
                  <li
                    key={n}
                    className={cn(
                      "relative aspect-square w-[72%] shrink-0 snap-start overflow-hidden rounded-[clamp(14px,1.3vw,22px)] shadow-[0_18px_36px_-12px_rgb(0_0_0/.55)] transition-transform duration-300 hover:z-10 sm:w-[38%] lg:hover:rotate-0 lg:hover:scale-[1.08]",
                      b.size,
                      SCATTER[k % SCATTER.length]
                    )}
                  >
                    <Image src={`/branding/social/${b.file}-${n}.webp`} alt={`${b.name} social media poster ${k + 1}`} fill className="object-cover" />
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
