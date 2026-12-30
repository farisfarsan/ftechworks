import ServicePageLayout from "@/components/ServicePageLayout";
import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata(
  "AI & Intelligent Systems",
  "Chatbots, document processing and AI-powered features: practical AI shipped into real products, trained on your own data.",
  "/ai"
);

export default function AiPage() {
  return (
    <ServicePageLayout
      path="/ai"
      eyebrow="AI and intelligent systems"
      title="Intelligence, applied."
      subtitle="Chatbots, document processing and AI-powered features: practical AI shipped into real products, trained on your own data."
      intro={[
        "We ship practical AI into real products: chatbots, document processing and intelligent features trained on your own data, not generic demos that fall apart outside a sales deck.",
        "From GPT-powered support bots with a custom knowledge base to automated document extraction and AI-powered search, every system is built around the data and workflows you already have, and integrated into the tools your team already uses.",
      ]}
      services={[
        {
          title: "AI chatbot integration",
          desc: "Smart chatbots powered by ChatGPT or Claude. They handle queries, qualify leads and support customers 24/7, trained on your data.",
          tags: ["OpenAI", "Claude", "LangChain"],
        },
        {
          title: "AI document processing",
          desc: "Extract, summarise and classify documents automatically. Invoices, contracts and reports become clean, structured data.",
          tags: ["GPT-4o", "RAG", "OCR", "Vector DB"],
        },
        {
          title: "AI-powered features",
          desc: "Add intelligence to existing apps: smart search, content generation, auto-tagging, recommendations and more.",
          tags: ["Embeddings", "Fine-tuning", "Agents"],
        },
      ]}
      deliverables={[
        "AI chatbots trained on your own knowledge base",
        "Lead qualification and 24/7 customer support automation",
        "Automated document extraction, summarisation and classification",
        "Invoice, contract and report processing pipelines",
        "Smart search and recommendations inside existing apps",
        "Content generation and auto-tagging features",
        "CRM and multi-channel deployment",
        "Full documentation, unit tests and a deployment guide",
      ]}
      stack={[
        "OpenAI",
        "Claude",
        "LangChain",
        "GPT-4o",
        "RAG",
        "OCR",
        "Vector DB",
        "Embeddings",
        "Fine-tuning",
        "Agents",
      ]}
      ctaTitle="Want AI in your product?"
      ctaBody="Tell us what you're building. We reply within 12 hours with honest advice and a clear plan."
    />
  );
}
