import { Button } from "@/components/ui/button";

// The changing word in the headline. globals.css (`words`) steps through four
// words plus a repeat of the first, so update the keyframes if the count changes.
const WORDS = ["experiences", "products", "platforms", "brands"];

export default function Hero() {
  return (
    <section id="home" className="container pt-[clamp(40px,4.6vw,68px)] text-center">
      <h1 className="text-[clamp(28px,10vw,42px)] font-extrabold leading-none tracking-[-0.025em] sm:text-[clamp(50px,5.3vw,76px)]">
        <span className="block">We build digital </span>
        <span className="sr-only">{WORDS[0]} </span>
        <span aria-hidden="true" className="my-[.05em] block h-[1.26em] overflow-hidden">
          <span className="words block">
            {[...WORDS, WORDS[0]].map((w, i) => (
              <span key={i} className="block h-[1.26em] py-[.04em]">
                <span className="inline-block h-full rounded-[.2em] bg-brand px-[.2em] text-onbrand leading-[1.1]">{w}</span>
              </span>
            ))}
          </span>
        </span>
        <span className="block">that scale.</span>
      </h1>

      <p className="mt-[clamp(24px,2.4vw,36px)] text-[clamp(20px,1.9vw,27px)] font-bold leading-[1.25] tracking-[-0.02em]">
        Welcome to Ftechworks.
      </p>
      <p className="lede mx-auto mt-3 max-w-[640px] [text-wrap:balance]">
        We help ambitious businesses <strong className="font-bold text-ink">stand out, win customers and grow.</strong>{" "}
        <br className="hidden sm:block" />
        You work directly with the founders, from first call to launch.
      </p>
      <div className="mt-[clamp(24px,2.2vw,32px)] flex flex-wrap justify-center gap-3">
        <Button href="#contact">Start your project</Button>
        <Button href="/work" variant="outline">
          See our work
        </Button>
      </div>
    </section>
  );
}
