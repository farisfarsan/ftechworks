import ServicePageLayout from "@/components/ServicePageLayout";
import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata(
  "Marketing",
  "SEO and digital marketing campaigns built on data: more visibility, more qualified traffic, more return on every dollar spent.",
  "/marketing"
);

export default function MarketingPage() {
  return (
    <ServicePageLayout
      path="/marketing"
      eyebrow="Marketing"
      title="Grow your reach, measurably."
      subtitle="SEO and digital marketing campaigns built on data: more visibility, more qualified traffic, more return on every dollar spent."
      intro={[
        "We grow your reach on data rather than guesswork. That starts with keyword research and search intent, then on-page and technical SEO work that makes your site easier for both search engines and people to read.",
        "Alongside organic growth, we run targeted campaigns across paid, social and email, all tracked through analytics, so you can see which channels actually return on the spend instead of guessing.",
      ]}
      services={[
        {
          title: "SEO",
          desc: "Data-driven SEO strategies to boost visibility, organic traffic and search rankings.",
          tags: ["Keyword Research", "On-Page SEO", "Technical SEO", "Analytics"],
        },
        {
          title: "Digital marketing",
          desc: "Targeted campaigns across channels to reach your audience and maximise ROI.",
          tags: ["Paid Ads", "Social Media", "Email Marketing", "Analytics"],
        },
      ]}
      deliverables={[
        "Keyword research and search intent mapping",
        "On-page SEO improvements",
        "Technical SEO audits and fixes",
        "Analytics setup and performance tracking",
        "Targeted paid ad campaigns",
        "Social media campaign management",
        "Email marketing campaigns",
        "Reporting on reach, traffic and ROI",
      ]}
      stack={[
        "Keyword Research",
        "On-Page SEO",
        "Technical SEO",
        "Analytics",
        "Paid Ads",
        "Social Media",
        "Email Marketing",
      ]}
      stackTitle="Channels and capabilities"
      ctaTitle="Want more traffic and leads?"
      ctaBody="Tell us what you're building. We reply within 12 hours with honest advice and a clear plan."
    />
  );
}
