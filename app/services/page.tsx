import Image from "next/image";
import JsonLdScript from "@/components/JsonLdScript";
import { VIOLET } from "@/components/ServicePageLayout";
import CtaBand from "@/components/sections/CtaBand";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/pageMetadata";
import { SERVICES } from "@/lib/services";
import { SITE_URL } from "@/lib/siteConfig";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata(
  "Services",
  "Web and app development, AI systems, dashboards, UI/UX, branding, marketing and video editing: seven services from one founder-led team.",
  "/services"
);

// Stock photos (Unsplash licence: free for commercial use), in public/services/<slug>.webp.
const PHOTO_ALT: Record<string, string> = {
  "/web-design-development": "Large monitor showing app and website screen designs",
  "/ai": "Glowing 3D network shaped like a brain on a purple stage",
  "/dashboards": "Colourful 3D charts and graphs on a dark blue background",
  "/uiux-app": "Hand holding a phone with a finance app open",
  "/branding": "Colour swatches and printed design samples on a desk",
  "/marketing": "3D social media icons on a blue background",
  "/video-editing": "Camera operator filming in blue and red light",
};

export default function ServicesPage() {
  return (
    <>
      <JsonLdScript
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
          ],
        }}
      />
      <JsonLdScript
        data={{
          "@type": "ItemList",
          itemListElement: SERVICES.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: s.label,
            url: `${SITE_URL}${s.href}`,
          })),
        }}
      />

      <section className="container pt-[clamp(28px,4vw,56px)]">
        <h1 className="h-display max-w-[1100px]">Everything you need to launch and grow.</h1>
        <p className="lede mt-7 max-w-[620px]">
          Seven services, one founder-led team. Pick one or bring us the whole problem: scope and price are fixed before
          we start.
        </p>
        <nav aria-label="Services on this page" className="mt-9 flex flex-wrap gap-2.5">
          {SERVICES.map((s) => (
            <a
              key={s.href}
              href={`#${s.href.slice(1)}`}
              className="inline-flex min-h-[48px] items-center rounded-full bg-surface px-5 font-bold transition-colors hover:bg-soft"
            >
              {s.label}
            </a>
          ))}
        </nav>
      </section>

      <div className="container section space-y-[clamp(64px,8vw,112px)]">
        {SERVICES.map((s, i) => (
          <section
            key={s.href}
            id={s.href.slice(1)}
            aria-labelledby={`${s.href.slice(1)}-title`}
            className="grid scroll-mt-5 items-center gap-x-16 gap-y-8 lg:grid-cols-2"
          >
            <div className={cn("min-w-0", i % 2 === 1 && "lg:order-2")}>
              <h2 id={`${s.href.slice(1)}-title`} className="h-section">
                {s.label}
              </h2>
              <p className="lede mt-5 max-w-[520px]">{s.desc}</p>
              <ul className="mt-6 max-w-[560px] font-semibold">
                {s.points.map((p) => (
                  <li key={p} className={cn("flex items-baseline gap-3.5 border-b-2 py-3", VIOLET.includes(s.href) ? "border-lilac" : "border-soft")}>
                    <span aria-hidden="true" className={cn("h-2.5 w-2.5 shrink-0 rounded-[3px]", VIOLET.includes(s.href) ? "bg-violet" : "bg-brand")} />
                    {p}
                  </li>
                ))}
              </ul>
              <Button href={s.href} variant="ink" className="mt-8">
                See details<span className="sr-only"> of {s.label}</span>
              </Button>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-4xl bg-soft sm:max-lg:aspect-[16/10]">
              <Image src={`/services/${s.href.slice(1)}.webp`} alt={PHOTO_ALT[s.href]} fill className="object-cover" />
            </div>
          </section>
        ))}
      </div>

      <CtaBand
        title="Not sure where to start?"
        body="Tell us the problem. We reply within 12 hours with honest advice and a clear plan."
      />
    </>
  );
}
