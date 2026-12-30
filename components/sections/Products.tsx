import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";

type Product = {
  name: string;
  tag: string;
  desc: string;
  logo: { src: string; alt: string; w: number; h: number; className: string };
  href?: string;
  host: string;
  /** panel behind the logo, picked to suit its colours */
  tint: string;
};

const PRODUCTS: Product[] = [
  {
    name: "Fcare",
    tag: "Clinic management",
    desc: "The calm way to run your clinic: online booking, a live front-desk queue, patient records, prescriptions, pharmacy stock and billing in one place.",
    logo: { src: "/products/fcare.png", alt: "Fcare by Ftechworks logo", w: 1200, h: 297, className: "w-[70%] max-w-[320px]" },
    href: "https://fcare.ftechworks.in/",
    host: "fcare.ftechworks.in",
    tint: "bg-[#d3f1e3]",
  },
  {
    name: "Fclean",
    tag: "Car wash software",
    desc: "An all-in-one system for car and bike wash centres: online booking, walk-in tokens, a live queue, washer job lists, bills and reports.",
    logo: { src: "/products/fclean.png", alt: "Fclean logo", w: 320, h: 249, className: "h-24 w-auto md:h-28" },
    host: "fclean.ftechworks.in",
    tint: "bg-[#d6e6ff]",
  },
  {
    name: "Ftrack",
    tag: "Attendance management",
    desc: "Attendance that runs itself: QR, GPS and selfie check-ins, shifts, leave, overtime and monthly reports for small and multi-branch teams.",
    logo: { src: "/products/ftrack.svg", alt: "Ftrack logo", w: 48, h: 48, className: "h-20 w-20 md:h-24 md:w-24" },
    host: "ftrack.ftechworks.in",
    tint: "bg-[#ffe3cf]",
  },
];

export default function Products() {
  return (
    <section id="products">
      <div className="container section">
        <h2 className="h-section max-w-3xl">Software we build and run ourselves.</h2>
        <div className="mt-11 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <Reveal key={p.name} className="relative flex flex-col rounded-3xl bg-surface p-3">
              <div className={`flex h-[150px] items-center justify-center rounded-2xl md:h-[200px] ${p.tint}`}>
                <Image src={p.logo.src} alt={p.logo.alt} width={p.logo.w} height={p.logo.h} className={`object-contain ${p.logo.className}`} />
              </div>
              <div className="flex flex-1 flex-col px-3 pb-4 pt-5 md:px-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="h-card">{p.name}</h3>
                  <span className={`pill ${p.href ? "bg-lime" : "bg-bg"}`}>{p.href ? "Live now" : "Coming soon"}</span>
                </div>
                <p className="text-[13px] text-muted">{p.tag}</p>
                <p className="mt-3 flex-1 text-muted">{p.desc}</p>
                {p.href && (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener"
                    className="mt-5 font-bold text-brand underline decoration-accent decoration-2 underline-offset-4 before:absolute before:inset-0 before:rounded-3xl hover:decoration-4"
                  >
                    {p.host}
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
