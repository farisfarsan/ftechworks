import FaqAccordion from "@/components/FaqAccordion";
import { BASE_FAQS } from "@/lib/content";

export default function FaqSection() {
  return (
    <section id="faq" className="bg-soft">
      <div className="container section split">
        <h2 className="h-section">Asked before every project.</h2>
        <FaqAccordion faqs={BASE_FAQS} />
      </div>
    </section>
  );
}
