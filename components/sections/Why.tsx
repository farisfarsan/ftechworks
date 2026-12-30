import { Check, X } from "lucide-react";

// Every "ours" line restates a commitment published elsewhere on the site
// (FAQ, About, stats). Don't add promises here that aren't stated there.
const ROWS = [
  { topic: "Your contact", usual: "An account manager in between", ours: "The founders, from first call to launch" },
  { topic: "Price", usual: "An estimate that keeps growing", ours: "Scope, price and timeline fixed in writing" },
  { topic: "Progress", usual: "Silence until the deadline", ours: "Updates every day while we build" },
  { topic: "Skills", usual: "One agency to build, another to market", ours: "Building and marketing in one team" },
  { topic: "After launch", usual: "Support billed from day one", ours: "Two weeks of free support and full documentation" },
];

export default function Why() {
  return (
    <section id="why" className="bg-ink text-white">
      <div className="container section">
        <h2 className="h-section">
          Why <span className="inline-block rounded-[.2em] bg-lime px-[.18em] pb-[.06em] text-ink">Ftechworks?</span>
        </h2>
        <p className="mt-6 max-w-[560px] text-lg leading-snug text-white/80">
          Hiring a tech or marketing team shouldn&apos;t be a gamble. Here is what changes when you work with us.
        </p>

        <div
          aria-hidden="true"
          className="mt-[clamp(32px,4vw,56px)] hidden grid-cols-[.7fr_1.1fr_1.5fr] gap-x-6 font-bold md:grid"
        >
          <span className="col-start-2 pb-4 text-white/70">The usual way</span>
          <span className="rounded-t-3xl bg-lime px-[clamp(20px,2.4vw,36px)] pb-1 pt-5 text-ink">With Ftechworks</span>
        </div>
        <ul className="mt-9 grid gap-3 md:mt-0 md:gap-0">
          {ROWS.map((r) => (
            <li
              key={r.topic}
              className="group flex flex-col overflow-hidden rounded-3xl bg-white/[.07] md:grid md:grid-cols-[.7fr_1.1fr_1.5fr] md:gap-x-6 md:overflow-visible md:rounded-none md:bg-transparent"
            >
              <h3 className="px-5 pt-5 text-xl font-bold leading-tight md:flex md:items-center md:border-t md:border-white/20 md:px-0 md:py-6">
                {r.topic}
              </h3>
              <p className="flex items-start gap-3 px-5 pb-4 pt-2 leading-snug text-white/70 md:items-center md:border-t md:border-white/20 md:px-0 md:py-6">
                <X aria-hidden="true" className="mt-0.5 h-[18px] w-[18px] shrink-0 md:mt-0" />
                <span>
                  <span className="sr-only">The usual way: </span>
                  {r.usual}
                </span>
              </p>
              <p className="flex items-start gap-3 bg-lime px-5 py-4 text-lg font-bold leading-snug text-ink md:items-center md:px-[clamp(20px,2.4vw,36px)] md:py-6 md:text-[clamp(16px,1.25vw,18px)] md:group-last:rounded-b-3xl">
                <Check aria-hidden="true" strokeWidth={3} className="mt-0.5 h-[22px] w-[22px] shrink-0 md:mt-0" />
                <span>
                  <span className="sr-only">With Ftechworks: </span>
                  {r.ours}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
