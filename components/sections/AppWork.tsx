import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

/* Grytt is live in both stores; the features listed are the ones on its own site. */
const FEATURES = [
  { title: "Log a set in one tap", text: "Swipe to log the next one, or a whole exercise." },
  { title: "Progress you can see", text: "Personal bests, weight trend and progress photos." },
  { title: "Snap a meal", text: "Take a photo or scan a barcode to log food." },
];
const STORES = [
  { name: "App Store", href: "https://apps.apple.com/us/app/grytt-workout-with-friends/id6749241453" },
  { name: "Google Play", href: "https://play.google.com/store/apps/details?id=com.grytt.fitness" },
];

/* Grytt's own App Store pictures. */
const SCREENS = [
  { file: "log", alt: "Log every set in seconds: a bench press workout with sets, weight and reps" },
  { file: "recovery", alt: "Know when to push: recovery, training and fuel scores for the day" },
  { file: "food", alt: "Snap your meal, macros done: a salmon dinner logged from a photo" },
  { file: "body", alt: "Watch your body change: progress photos and weight over three months" },
  { file: "coach", alt: "Real coach, real feedback: a coach's written notes on a squat video" },
];

export default function AppWork() {
  return (
    <section id="work" className="container pb-[clamp(64px,8vw,120px)]">
      <h2 className="wide text-[clamp(34px,3.7vw,54px)] font-extrabold leading-[1.06] tracking-[-0.03em]">An app we&apos;ve built.</h2>
      <div className="mt-[clamp(28px,4vw,56px)] grid overflow-hidden rounded-4xl bg-accent text-ink lg:grid-cols-2">
        <div className="p-[clamp(28px,4.4vw,68px)] lg:self-center">
          <h3 className="wide text-[clamp(34px,3.35vw,48px)] font-extrabold leading-none tracking-[-0.03em]">Grytt</h3>
          <p className="mt-4 max-w-[460px] text-[clamp(16px,1.25vw,18px)] font-semibold leading-snug">
            A workout tracker and coaching app for people who train and the coaches who guide them.
          </p>
          <ul className="mt-8 grid max-w-[460px] gap-4 border-t-2 border-ink pt-6">
            {FEATURES.map((f) => (
              <li key={f.title}>
                <p className="text-lg font-bold leading-snug">{f.title}</p>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-3">
            {STORES.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 font-bold text-white transition-colors hover:bg-white hover:text-ink"
              >
                {s.name}
                <ArrowUpRight aria-hidden className="size-5" />
                <span className="sr-only"> (opens Grytt in a new tab)</span>
              </a>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-center px-6 pb-[clamp(28px,4.4vw,68px)] lg:px-0 lg:pr-[clamp(24px,4vw,64px)] lg:pt-[clamp(28px,4.4vw,68px)]">
          <Image
            src="/app/grytt-pair.webp"
            alt="Two phones showing the Grytt app: muscle analytics, and a home screen with weekly progress"
            width={705}
            height={785}
            className="h-auto w-full max-w-[540px]"
          />
        </div>
      </div>
      {/* All five side by side on large screens, a swipe row that runs to the screen edge below that. */}
      <ul
        tabIndex={0}
        aria-label="Grytt app screens"
        className="mt-[clamp(14px,1.6vw,24px)] flex snap-x [--edge:clamp(18px,4vw,56px)] snap-mandatory gap-[clamp(14px,1.6vw,24px)] max-lg:-mx-[var(--edge)] max-lg:overflow-x-auto max-lg:scroll-px-[var(--edge)] max-lg:px-[var(--edge)] max-lg:[scrollbar-width:none]"
      >
        {SCREENS.map((s) => (
          <li key={s.file} className="relative w-[66%] shrink-0 snap-start overflow-hidden rounded-[clamp(20px,1.9vw,30px)] sm:w-[34%] lg:w-auto lg:flex-1 lg:shrink">
            <Image src={`/app/grytt-${s.file}.webp`} alt={s.alt} width={780} height={1691} className="aspect-[780/1691] h-auto w-full object-cover" />
          </li>
        ))}
      </ul>
    </section>
  );
}
