import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import SectionHead from "./SectionHead";

type Product = {
  name: string;
  tag: string;
  desc: string;
  pills: string[];
  logo: { src: string; alt: string; w: number; h: number; className: string };
  href?: string;
  host: string;
};

const PRODUCTS: Product[] = [
  {
    name: "Fcare",
    tag: "Clinic management",
    desc: "The calm way to run your clinic: online booking, a live front-desk queue, patient records, prescriptions, pharmacy stock and billing in one place.",
    pills: ["Booking", "Patient records", "Billing"],
    logo: { src: "/products/fcare.png", alt: "Fcare by Ftechworks logo", w: 1200, h: 297, className: "w-[70%] max-w-[320px]" },
    href: "https://fcare.ftechworks.in/",
    host: "fcare.ftechworks.in",
  },
  {
    name: "Fclean",
    tag: "Car wash software",
    desc: "An all-in-one system for car and bike wash centres: online booking, walk-in tokens, a live queue, washer job lists, bills and reports.",
    pills: ["Booking", "Live queue", "Reports"],
    logo: { src: "/products/fclean.png", alt: "Fclean logo", w: 320, h: 249, className: "h-28 w-auto" },
    href: "https://fclean.ftechworks.in/",
    host: "fclean.ftechworks.in",
  },
  {
    name: "Ftrack",
    tag: "Attendance management",
    desc: "Attendance that runs itself: QR, GPS and selfie check-ins, shifts, leave, overtime and monthly reports for small and multi-branch teams.",
    pills: ["QR & GPS", "Shifts & leave", "Reports"],
    logo: { src: "/products/ftrack.svg", alt: "Ftrack logo", w: 48, h: 48, className: "h-24 w-24" },
    href: "https://ftrack.ftechworks.in/",
    host: "ftrack.ftechworks.in",
  },
];

export default function Products() {
  return (
    <section id="products" className="section">
      <div className="hairline absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="container">
        <SectionHead
          no="05"
          eyebrow="Our SaaS products"
          title={
            <>
              Software we <span className="serif-accent">build</span> and run ourselves.
            </>
          }
          sub="Beyond client work, we ship our own products for everyday businesses. Fcare, Fclean and Ftrack are all live now."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08} className="h-full">
              <SpotlightCard href={p.href} external className="flex h-full flex-col">
                <div className="relative flex h-48 items-center justify-center bg-white">
                  <Image
                    src={p.logo.src}
                    alt={p.logo.alt}
                    width={p.logo.w}
                    height={p.logo.h}
                    className={`object-contain ${p.logo.className}`}
                  />
                  {p.href ? (
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 bg-brand px-2.5 py-1 font-mono text-[11px] font-medium text-onbrand">
                      Live <ArrowUpRight className="h-3 w-3" />
                    </span>
                  ) : (
                    <span className="absolute right-3 top-3 border border-black/15 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-black/60">
                      Coming soon
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="font-mono text-[11px] uppercase tracking-[.1em] text-brand2">{p.tag}</div>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight">{p.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.desc}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.pills.map((t) => (
                      <span key={t} className="rounded-none border border-line/10 bg-line/[.04] px-3 py-1 font-mono text-[11px] text-muted">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-line/10 pt-4 font-mono text-[11px] text-subtle">
                    {p.href ? (
                      <>
                        {p.host} <ArrowUpRight className="h-4 w-4 transition group-hover:text-brand2" />
                      </>
                    ) : (
                      "Launching soon"
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
