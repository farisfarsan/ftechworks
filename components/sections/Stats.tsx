import { STATS } from "@/lib/stats";
import { cn } from "@/lib/utils";

const TILES = ["bg-ink text-white [&_dd]:text-lime", "bg-violet text-white", "bg-soft text-ink", "bg-accent text-ink"];

export default function Stats() {
  return (
    <section aria-label="Facts" className="container pb-[clamp(56px,7vw,96px)] pt-[clamp(36px,4vw,56px)]">
      <dl className="grid grid-cols-2 gap-[clamp(10px,1.2vw,16px)] lg:grid-cols-4">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className={cn("flex flex-col-reverse justify-end rounded-[clamp(18px,1.8vw,24px)] p-[clamp(16px,1.8vw,26px)]", TILES[i % TILES.length])}
          >
            <dt className="mt-1.5 leading-[1.35] lg:text-[13.5px]">{s.label}</dt>
            <dd className="text-[clamp(34px,3.35vw,48px)] font-extrabold leading-[1.05] tracking-[-0.025em]">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
