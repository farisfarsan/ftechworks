import { Button } from "@/components/ui/button";

export default function CtaBand({
  title,
  body,
  secondary = { href: "/work", label: "See our work" },
}: {
  title: string;
  body: string;
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="bg-accent">
      <div className="container section flex flex-wrap items-end justify-between gap-8">
        <div className="min-w-0 flex-[1_1_480px]">
          <h2 className="h-section !text-[clamp(36px,4.2vw,60px)]">{title}</h2>
          <p className="mt-6 max-w-[520px] text-xl leading-snug">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href="/#contact" variant="ink">
            Start a project
          </Button>
          <Button href={secondary.href} variant="outline">
            {secondary.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
