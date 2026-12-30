import Image from "next/image";
import SocialWork from "@/components/sections/SocialWork";
import { cn } from "@/lib/utils";

/* `fit`: product shots on a flat colour are shown whole, on that same colour. */
type Shot = { file: string; alt: string; fit?: string; wide?: boolean; size?: "tall" | "big" };
type Brand = { id: string; name: string; kind: string; desc: string; shots: Shot[] };

// Shots fill a six-column mosaic: 4 + 2 on the first row, then threes; `size` overrides that.
const BRANDS: Brand[] = [
  {
    id: "samak",
    name: "Samak Restaurant",
    kind: "Seafood restaurant",
    desc: "A wordmark with a fish built in and a repeating scale pattern, from the lit shopfront sign to the takeaway cup.",
    shots: [
      { file: "logo", alt: "Samak Restaurant logo, its S drawn as a fish, over a dining room" },
      { file: "cups", alt: "Three blue Samak paper cups", size: "tall" },
      { file: "apron", alt: "Blue Samak staff apron on a hanger", size: "tall" },
      { file: "sign", alt: "Samak illuminated shopfront sign at night", size: "big" },
      { file: "boxes", alt: "Samak takeaway food boxes" },
      { file: "cards", alt: "Samak business cards, front and back", fit: "#023660" },
      { file: "colours", alt: "Samak logo on white, black, blue and grey", wide: true },
    ],
  },
  {
    id: "aman",
    name: "Aman",
    kind: "Clothing",
    desc: "A fine-lined wordmark in deep navy that carries from the shop sign to the bag, the swing tag and the shirt.",
    shots: [
      { file: "logo", alt: "Aman logo in white on navy fabric" },
      { file: "bag", alt: "White Aman paper shopping bag", fit: "#161e40" },
      { file: "sign", alt: "Aman hanging sign in a clothing store" },
      { file: "tags", alt: "Aman swing tags and printed T-shirt" },
      { file: "lookbook", alt: "Three Aman lookbook cards" },
    ],
  },
  {
    id: "sprouts",
    name: "Sprouts Enterprises",
    kind: "Agriculture",
    desc: "The letter O becomes a budding seed with a small leaf. One idea that works on a card, a cap or a bottle.",
    shots: [
      { file: "logo", alt: "Sprouts Enterprises logo over a green crop field" },
      { file: "cap", alt: "Green cap with the Sprouts logo", fit: "#0b2d04" },
      { file: "cards", alt: "Sprouts business cards and staff ID card", fit: "#0b2d04" },
      { file: "bottles", alt: "Two Sprouts branded water bottles" },
      { file: "colours", alt: "Sprouts logo on five brand colour backgrounds" },
    ],
  },
  {
    id: "terminus",
    name: "Terminus",
    kind: "Tours and travels",
    desc: "A plane circling the globe, in bright blue and green, made to be spotted on luggage, uniforms and the front desk.",
    shots: [
      { file: "logo", alt: "Terminus Tours and Travels logo over a plane above the coast" },
      { file: "luggage", alt: "Two blue Terminus suitcases", fit: "#022943" },
      { file: "screens", alt: "Terminus branding on a tablet and a phone", fit: "#022945" },
      { file: "bottles", alt: "Blue and green Terminus bottles", fit: "#022945" },
      { file: "pass", alt: "Terminus lanyard and pass", fit: "#ffffff" },
      { file: "shirts", alt: "Two people on a beach in blue Terminus T-shirts", wide: true },
      { file: "cap", alt: "White and blue Terminus cap", fit: "#ffffff" },
      { file: "office", alt: "Reception desk with the Terminus wall sign" },
    ],
  },
];

export default function BrandWork() {
  return (
    <>
      <section id="work" className="container section">
        <h2 className="h-section max-w-3xl">Brands we&apos;ve designed.</h2>
        <div className="mt-[clamp(32px,4vw,56px)] space-y-[clamp(56px,7vw,104px)]">
          {BRANDS.map((b) => (
            <article key={b.id} id={b.id}>
              <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-3">
                <div>
                  <p className="font-bold text-brand">{b.kind}</p>
                  <h3 className="wide mt-1 text-[clamp(26px,2.5vw,36px)] font-extrabold leading-[1.05] tracking-[-0.025em]">{b.name}</h3>
                </div>
                <p className="max-w-[520px] text-lg leading-snug text-muted">{b.desc}</p>
              </div>
              <div className="mt-7 grid auto-rows-[clamp(112px,20vw,270px)] grid-cols-2 gap-[clamp(10px,1.3vw,18px)] md:grid-cols-6">
                {b.shots.map((s, i) => (
                  <div
                    key={s.file}
                    style={{ backgroundColor: s.fit }}
                    className={cn(
                      "relative overflow-hidden rounded-[clamp(16px,1.8vw,24px)] md:col-span-2",
                      (i === 0 || s.size === "big") && "col-span-2 max-md:row-span-2 md:col-span-4 md:row-span-2",
                      i === 1 && "md:row-span-2",
                      s.size === "tall" && "row-span-2",
                      s.wide && "max-md:col-span-2 max-md:row-span-2"
                    )}
                  >
                    <Image
                      src={`/branding/${b.id}/${s.file}.webp`}
                      alt={s.alt}
                      fill
                      className={s.fit ? "object-contain" : "object-cover"}
                    />
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <SocialWork />
    </>
  );
}
