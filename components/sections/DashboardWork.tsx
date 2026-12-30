import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

/* Fcare is our own product, live at fcare.ftechworks.in. The screenshot is a real clinic's account with
   the doctor's name removed: keep people's names out of any replacement. */
const PARTS = ["Front desk", "Appointments", "Patient records", "Prescriptions", "Pharmacy", "Billing", "English and Malayalam"];

export default function DashboardWork() {
  return (
    <section id="work" className="container pb-[clamp(64px,8vw,120px)]">
      <h2 className="wide text-[clamp(34px,3.7vw,54px)] font-extrabold leading-[1.06] tracking-[-0.03em]">A dashboard we&apos;ve built.</h2>
      <div className="mt-[clamp(28px,4vw,56px)] overflow-hidden rounded-4xl bg-lime px-[clamp(20px,4.4vw,68px)] pt-[clamp(28px,4.4vw,68px)] text-ink">
        <div className="grid gap-x-16 gap-y-7 lg:grid-cols-2">
          <div>
            <h3 className="wide text-[clamp(34px,3.35vw,48px)] font-extrabold leading-none tracking-[-0.03em]">Fcare</h3>
            <p className="mt-4 max-w-[500px] text-[clamp(16px,1.25vw,18px)] font-semibold leading-snug">
              Our clinic management software. Doctors, reception and owners all work from one screen.
            </p>
          </div>
          <div className="lg:pt-2">
            <ul className="flex flex-wrap gap-2">
              {PARTS.map((p) => (
                <li key={p} className="pill bg-white">
                  {p}
                </li>
              ))}
            </ul>
            <a
              href="https://fcare.ftechworks.in/"
              target="_blank"
              rel="noopener"
              className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 font-bold text-white transition-colors hover:bg-white hover:text-ink"
            >
              See Fcare
              <ArrowUpRight aria-hidden className="size-5" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
        <div className="mt-[clamp(32px,4vw,56px)] overflow-hidden rounded-t-[clamp(14px,1.6vw,24px)] border-x-[6px] border-t-[6px] border-ink bg-white md:border-x-8 md:border-t-8">
          {/* Phones get a close-up, because the whole screen would be too small to read. */}
          <Image
            src="/app/fcare-phone.webp"
            alt="Fcare on a clinic's screen: today's appointments and the first setup step"
            width={400}
            height={580}
            className="h-auto w-full md:hidden"
          />
          <Image
            src="/app/fcare.webp"
            alt="Fcare dashboard: setup steps for a clinic, with today's appointments, patients in clinic, money collected and pending payments"
            width={1903}
            height={668}
            className="hidden h-auto w-full md:block"
          />
        </div>
      </div>
    </section>
  );
}
