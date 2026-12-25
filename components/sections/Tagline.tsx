import { Reveal } from "@/components/ui/reveal";

const WORDS = ["Build.", "Grow.", "Scale."];

/* Closing brand statement: three oversized words, the last one in the accent colour. */
export default function Tagline() {
  return (
    <section aria-label="Build. Grow. Scale." className="relative overflow-hidden py-20 md:py-28">
      <div className="hairline absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="container text-center">
        <div role="heading" aria-level={2} className="font-display font-bold leading-[.95] tracking-[-0.035em] text-[clamp(3.2rem,12vw,9.5rem)]">
          {WORDS.map((w, i) => (
            <Reveal key={w} delay={i * 0.12} y={40} className={i === 2 ? "block text-brand2" : "block text-ink"}>
              {w}
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.45}>
          <p className="lede mx-auto mt-8 max-w-xl">From first idea to a product that grows with your business.</p>
        </Reveal>
      </div>
    </section>
  );
}
