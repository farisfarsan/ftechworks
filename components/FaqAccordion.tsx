import { Plus } from "lucide-react";

export type Faq = { q: string; a: string };

/* Native <details>: opens without JavaScript, and answers stay in the HTML. */
export default function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="grid gap-3">
      {faqs.map((f, i) => (
        <details key={f.q} open={i === 0} className="group rounded-2xl bg-surface px-5 md:px-7">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-[clamp(16px,1.25vw,18px)] font-bold leading-[1.3] tracking-[-0.01em] [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-soft transition-colors group-open:bg-brand group-open:text-onbrand">
              <Plus className="h-5 w-5 transition-transform duration-300 group-open:rotate-45" />
            </span>
          </summary>
          <p className="max-w-2xl pb-6 text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
