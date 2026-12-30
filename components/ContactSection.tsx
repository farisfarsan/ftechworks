import { ArrowUpRight, Clock, Mail } from "lucide-react";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { Button } from "@/components/ui/button";
import { CONTACT_EMAIL, WA_LINK } from "@/lib/siteConfig";

export default function ContactSection() {
  return (
    <section id="contact" className="bg-accent">
      <div className="container section grid items-center gap-x-16 gap-y-12 lg:grid-cols-2">
        <div>
          <h2 className="wide text-[clamp(48px,6vw,88px)] font-extrabold leading-[.94] tracking-[-0.03em]">
            Build.
            <br />
            Grow.
            <br />
            Scale.
          </h2>
          <p className="mt-7 max-w-[420px] text-xl leading-snug">
            Tell us the idea. You get a free 30-minute call, then a written proposal within 24 hours.
          </p>
        </div>
        <div className="rounded-3xl bg-ink p-[clamp(24px,3.4vw,48px)] text-white">
          <h3 className="wide text-[clamp(24px,2.1vw,30px)] font-extrabold leading-[1.1] tracking-[-0.02em] [text-wrap:balance]">
            Message the founders directly.
          </h3>
          <p className="mt-4 flex items-center gap-2.5 text-white/80">
            <Clock aria-hidden="true" className="h-5 w-5 shrink-0 text-lime" />
            We reply to every message within 12 hours.
          </p>
          <div className="mt-8 flex flex-col gap-3">
            <Button href={WA_LINK} target="_blank" rel="noopener noreferrer" variant="lime">
              <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
            </Button>
            <Button href={`mailto:${CONTACT_EMAIL}`} variant="outline">
              <Mail aria-hidden="true" className="h-5 w-5" /> Email us
            </Button>
          </div>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-8 flex items-center justify-between border-t border-white/25 pt-5 font-semibold transition-colors hover:text-lime"
          >
            {CONTACT_EMAIL}
            <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
