import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/lib/services";

export default function Services() {
  return (
    <section id="services" className="bg-brand text-onbrand">
      <div className="container section split">
        <div>
          <h2 className="h-section">One team, <span className="text-lime">start to finish.</span></h2>
          <p className="mt-6 max-w-[360px] text-white/80">
            Pick one service or bring us the whole problem. Scope and price are fixed before we start.
          </p>
          <Button href="/services" variant="lime" size="md" className="mt-7">
            See all services
          </Button>
        </div>
        <ul className="wide text-[clamp(18px,1.7vw,24px)] font-bold leading-[1.15] tracking-[-0.02em]">
          {SERVICES.map((s) => (
            <li key={s.href} className="border-white/20 [&+li]:border-t">
              <Link href={s.href} className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-lime">
                {s.label}
                <ArrowUpRight
                  aria-hidden="true"
                  strokeWidth={3}
                  className="h-[.8em] w-[.8em] shrink-0 text-lime transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
