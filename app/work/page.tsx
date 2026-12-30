import WorkGallery from "@/components/WorkGallery";
import CtaBand from "@/components/sections/CtaBand";
import JsonLdScript from "@/components/JsonLdScript";
import { SITE_URL } from "@/lib/siteConfig";
import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata(
  "Work",
  "Websites, apps, software and brands we have made for companies in India and the Gulf.",
  "/work"
);

export default function WorkPage() {
  return (
    <>
      <JsonLdScript
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_URL}/work` },
          ],
        }}
      />

      <section className="container pb-10 pt-[clamp(28px,4vw,56px)]">
        <h1 className="h-display">Built with care.</h1>
        <p className="lede mt-7 max-w-[620px]">
          Websites, apps, software and brands we have made for companies in India and the Gulf.
        </p>
      </section>

      <section className="container pb-[clamp(64px,8vw,120px)]">
        <h2 className="sr-only">Selected work</h2>
        <WorkGallery />
      </section>

      <CtaBand
        title="Like what you see?"
        body="Tell us what you're building. We reply within 12 hours with honest advice and a clear plan."
        secondary={{ href: "/services", label: "See all services" }}
      />
    </>
  );
}
