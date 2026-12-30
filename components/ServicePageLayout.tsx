import type { ReactNode } from "react";
import JsonLdScript from "@/components/JsonLdScript";
import ServiceVideo from "@/components/ServiceVideo";
import CtaBand from "@/components/sections/CtaBand";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SITE_URL } from "@/lib/siteConfig";
import { cn } from "@/lib/utils";

export type ServiceBlock = {
  title: string;
  desc: string;
  tags: string[];
};

/* Creative services and AI wear violet; the rest wear navy. */
export const VIOLET = ["/ai", "/uiux-app", "/branding", "/video-editing"];

/* Column span on a six-column row so 2, 3 and 5 cards all fill their rows. */
function span(i: number, total: number) {
  if (total === 2) return "lg:col-span-3";
  if (total % 3 === 2 && i >= total - 2) return "lg:col-span-3";
  return "lg:col-span-2";
}

export default function ServicePageLayout({
  path,
  eyebrow,
  title,
  subtitle,
  intro,
  services,
  deliverables,
  stack,
  stackTitle = "Tools we use",
  work,
  ctaTitle,
  ctaBody,
}: {
  path: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  intro?: string[];
  services: ServiceBlock[];
  deliverables?: string[];
  stack?: string[];
  stackTitle?: string;
  /** real projects, shown straight after the header */
  work?: ReactNode;
  ctaTitle: string;
  ctaBody: string;
}) {
  const violet = VIOLET.includes(path);
  const url = `${SITE_URL}${path}`;

  return (
    <>
      <JsonLdScript
        data={{
          "@type": "Service",
          name: title,
          serviceType: eyebrow,
          description: subtitle,
          url,
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: "Worldwide",
        }}
      />
      <JsonLdScript
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
            { "@type": "ListItem", position: 3, name: title, item: url },
          ],
        }}
      />

      <section className="container grid items-center gap-x-16 gap-y-12 pb-[clamp(64px,8vw,120px)] pt-[clamp(28px,4vw,56px)] lg:grid-cols-[1.15fr_1fr]">
        <div className="min-w-0">
          <p className={cn("mb-5 flex items-center gap-2.5 font-label text-[17px] sm:text-[20px] font-semibold leading-tight tracking-[-0.01em]", violet ? "text-violet" : "text-brand")}>
            <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-[3px] bg-current" />
            {eyebrow}
          </p>
          <h1 className="h-display !text-[clamp(38px,5.1vw,74px)]">{title}</h1>
          <p className="lede mt-7 max-w-[560px]">{subtitle}</p>
          <Button href="/#contact" className="mt-8">
            Start your project
          </Button>
        </div>
        <ServiceVideo name={path.slice(1)} />
      </section>

      {work}

      <section className={violet ? "bg-violet text-white" : "bg-brand text-onbrand"}>
        <div className="container section">
          <div className="split">
            <h2 className="h-section !text-[clamp(34px,3.7vw,54px)]">What we do.</h2>
            {intro && intro.length > 0 && (
              <div>
                <p className="text-[clamp(18px,1.55vw,22px)] font-semibold leading-[1.28] tracking-[-0.015em]">{intro[0]}</p>
                {intro.slice(1).map((p) => (
                  <p key={p} className="mt-7 border-t border-white/35 pt-6 text-lg text-white/90 lg:pl-[25%]">
                    {p}
                  </p>
                ))}
              </div>
            )}
          </div>
          <div className="mt-[clamp(40px,4.6vw,68px)] grid gap-5 lg:grid-cols-6">
            {services.map((s, i) => (
              <Reveal key={s.title} className={cn("flex flex-col rounded-3xl bg-surface p-[30px] text-ink", span(i, services.length))}>
                <h3 className="text-[20px] font-bold leading-[1.15] tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-3 flex-1 text-muted">{s.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className={cn("pill", violet ? "bg-lilac" : "bg-soft")}>
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {deliverables && deliverables.length > 0 && (
        <section className={violet ? "bg-ink text-white" : "bg-soft"}>
          <div className="container section split">
            <div>
              <h2 className="h-section">What you get.</h2>
              {stack && stack.length > 0 && (
                <div className="mt-8 max-w-[420px]">
                  <h3 className="font-bold">{stackTitle}</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {stack.map((t) => (
                      <span key={t} className={cn("pill", violet ? "bg-white/10" : "bg-surface")}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <ul className="text-[clamp(15px,1.2vw,17px)] font-semibold leading-snug">
              {deliverables.map((d) => (
                <li key={d} className={cn("flex items-baseline gap-4 border-b py-[15px]", violet ? "border-white/25" : "border-ink/20")}>
                  <span aria-hidden="true" className={cn("h-3 w-3 shrink-0 rounded-[3px]", violet ? "bg-lime" : "bg-brand")} />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand title={ctaTitle} body={ctaBody} />
    </>
  );
}
