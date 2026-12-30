"use client";

import { Pause, Play, Square, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/* What the voice says for each service. `start` is where in its story the recording of the video
   begins and `from` is where in that story each line's scene starts (both 0 to 1). `voice` is when
   each line starts in public/videos/<name>.mp3, then when the recording ends, in seconds. Every line
   must match what the service page itself says, and changing one means recording it again. */
type Story = {
  start: number;
  voice: number[];
  steps: { from: number; say: string }[];
  more: string[]; // spoken after the scenes, while the video simply plays on
};
const STORIES: Record<string, Story> = {
  "web-design-development": {
    start: 0.27,
    voice: [0, 3.1, 6.89, 10.72, 14.55, 17.59, 20.34],
    steps: [
      { from: 0, say: "We build websites that turn visitors into clients." },
      { from: 0.3, say: "They look right on every screen: desktop, tablet and phone." },
      { from: 0.6, say: "And they load fast and are ready for search engines, from day one." },
    ],
    more: [
      "We also build dashboards, customer portals and admin panels.",
      "You get tested code, with full documentation.",
      "And we stay with you for two weeks after launch.",
    ],
  },
  ai: {
    start: 0.75,
    voice: [0, 4.06, 8.13, 12.34, 17.13, 20.0, 22.9],
    steps: [
      { from: 0, say: "We build AI that knows your business, trained on your own data." },
      { from: 0.42, say: "It helps your customers day and night, and finds the leads worth calling." },
      { from: 0.56, say: "And it connects to your customer records and the channels you already use." },
    ],
    more: [
      "It can also read invoices, contracts and reports, and pull out what matters.",
      "We can add smart search to the apps you already have.",
      "And everything comes with full documentation.",
    ],
  },
  dashboards: {
    start: 0.6,
    voice: [0, 5.67, 8.17, 11.91, 15.16, 19.88, 22.63],
    steps: [
      { from: 0, say: "We build software that keeps your business in one place: invoices, payments and bookings." },
      { from: 0.2, say: "Clear reports show you how things are going." },
      { from: 0.4, say: "And automatic reminders tell you before anything expires." },
    ],
    more: [
      "Staff and admins each get their own level of access.",
      "We also build systems for schools and clinics, from admissions to appointments.",
      "And we stay with you for two weeks after launch.",
    ],
  },
  "uiux-app": {
    start: 0.47,
    voice: [0, 3.75, 8.13, 12.42, 17.06, 18.87, 21.61],
    steps: [
      { from: 0, say: "We design and build apps for iPhone and Android, together." },
      { from: 0.27, say: "You try a prototype first, so the app is easy to use before we build it." },
      { from: 0.57, say: "Then notifications and offline support keep it useful, every day." },
    ],
    more: [
      "A first version can go from idea to live product in four to eight weeks.",
      "We connect it to your backend.",
      "And we stay with you for two weeks after launch.",
    ],
  },
  branding: {
    start: 0.4,
    voice: [0, 3.47, 7.23, 11.06, 14.05, 17.22, 20.25],
    steps: [
      { from: 0, say: "We design your logo, and explore more than one idea." },
      { from: 0.3, say: "Then we build the colours and patterns that hold your brand together." },
      { from: 0.6, say: "And we carry it into the real world, from the cup to the shopfront." },
    ],
    more: [
      "Strategy and positioning always come first.",
      "We can design your staff aprons and uniforms too.",
      "And at the end, every source file is yours.",
    ],
  },
  marketing: {
    start: 0.62,
    voice: [0, 3.81, 7.75, 10.67, 14.35, 18.86, 22.58],
    steps: [
      { from: 0, say: "We help people find you, with keyword research and SEO." },
      { from: 0.3, say: "We reach more of them, through paid, social and email campaigns." },
      { from: 0.55, say: "And clear reports show you which channels are working." },
    ],
    more: [
      "We also check your site for technical problems, and fix them.",
      "We look at what people really mean when they search, not only the words they type.",
      "And we set up your analytics, so decisions come from data.",
    ],
  },
  "video-editing": {
    start: 0.8,
    voice: [0, 3.86, 7.29, 9.67, 12.37, 16.09, 17.83],
    steps: [
      { from: 0, say: "We cut your footage into promos, ads and social content." },
      { from: 0.334, say: "We grade the colour, design the sound, and mix the audio." },
      { from: 0.667, say: "Then we export it for every platform." },
    ],
    more: [
      "We also make animated explainer videos.",
      "We add moving text, and motion graphics in your brand style.",
      "And we deliver fast.",
    ],
  },
};
const stepAt = ({ start, steps }: Story, played: number) => {
  const t = (start + played) % 1;
  return steps.reduce((found, s, i) => (t >= s.from ? i : found), 0);
};

/* The host does not answer partial requests, which iPhones need to play media and every browser needs
   to jump within it. So each file is fetched whole first and played from memory. */
const load = (url: string, signal: AbortSignal) =>
  fetch(url, { signal }).then(async (r) => {
    if (!r.ok) throw new Error(`${url}: ${r.status}`);
    return URL.createObjectURL(await r.blob());
  });

/* A silent looping illustration for a service page: public/videos/<name>.mp4, with its first frame
   as a still (<name>.webp) so the space is never blank. It plays only while on screen, and stays
   still for people who ask for reduced motion until they press play. The picture is decorative; the
   panel under it shows the line for the current scene, and screen readers get every line. "Listen"
   speaks the lines, with the picture slowed or sped up to keep pace. Sound never starts by itself. */
export default function ServiceVideo({ name }: { name: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const spoken = useRef(""); // the voice, once downloaded; only picked up on a press, never swapped in mid-sentence
  const stopped = useRef(false); // paused by the visitor, so scrolling back must not restart it
  const [playing, setPlaying] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const story = STORIES[name];
  const lines = [...story.steps.map((s) => s.say), ...story.more];
  const [step, setStep] = useState(() => stepAt(story, 0));

  useEffect(() => {
    const v = video.current;
    const a = audio.current;
    if (!v || !a) return;
    stopped.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gone = new AbortController();
    const urls: string[] = [];
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !stopped.current) v.play().catch(() => {});
      else if (!e.isIntersecting) {
        v.pause();
        a.pause();
      }
    });
    const ready = (file: string) =>
      load(file, gone.signal).then(
        (url) => {
          urls.push(url);
          return url;
        },
        () => file
      );
    // The voice waits for the picture, so it never delays it.
    ready(`/videos/${name}.mp4`).then(async (picture) => {
      if (gone.signal.aborted) return;
      v.src = picture;
      io.observe(v);
      const voice = await ready(`/videos/${name}.mp3`);
      if (!gone.signal.aborted) spoken.current = voice;
    });
    return () => {
      gone.abort();
      io.disconnect();
      a.pause();
      spoken.current = "";
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [name]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else {
      v.pause();
      audio.current?.pause();
    }
  };

  const listen = () => {
    const v = video.current;
    const a = audio.current;
    if (!v || !a) return;
    if (!a.paused) return a.pause();
    const src = spoken.current || `/videos/${name}.mp3`;
    if (a.getAttribute("src") !== src) a.src = src;
    a.currentTime = 0;
    a.play().catch(() => setSpeaking(false));
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stopped.current = false;
      v.play().catch(() => {});
    }
  };

  // Show the line being spoken and keep the picture on its scene.
  const follow = () => {
    const v = video.current;
    const a = audio.current;
    if (!v || !a || a.paused) return;
    const { start, steps, voice } = story;
    const i = lines.reduce((found, _, n) => (a.currentTime >= voice[n] ? n : found), 0);
    setStep(i);
    if (i >= steps.length) v.playbackRate = 1;
    if (i >= steps.length || v.paused || !v.duration) return;
    const scene = (steps[i + 1]?.from ?? 1) - steps[i].from;
    const line = voice[i + 1] - voice[i];
    const at = steps[i].from + (scene * (a.currentTime - voice[i])) / line;
    const target = ((at - start + 1) % 1) * v.duration;
    const off = Math.abs(target - v.currentTime);
    if (Math.min(off, v.duration - off) > 0.3) v.currentTime = target;
    v.playbackRate = (scene * v.duration) / line;
  };

  const silent = () => {
    setSpeaking(false);
    if (video.current) video.current.playbackRate = 1;
  };

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-4xl bg-ink text-white max-lg:mx-auto max-lg:max-w-[640px]">
      <div className="relative aspect-square bg-soft">
        <video
          ref={video}
          poster={`/videos/${name}.webp`}
          muted
          loop
          playsInline
          aria-hidden="true"
          tabIndex={-1}
          onTimeUpdate={(e) => {
            if (!speaking) setStep(stepAt(story, e.currentTarget.currentTime / (e.currentTarget.duration || 1)));
          }}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="h-full w-full object-cover"
        />
        <audio
          ref={audio}
          preload="auto"
          onPlay={() => setSpeaking(true)}
          onTimeUpdate={follow}
          onPause={silent}
          onEnded={silent}
          onError={silent}
        />
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause animation" : "Play animation"}
          className="absolute bottom-4 left-4 flex size-11 items-center justify-center rounded-full bg-white text-ink shadow-[0_4px_14px_rgb(0_0_0/.25)] transition-colors hover:bg-lime"
        >
          {playing ? <Pause aria-hidden className="size-5 fill-current" /> : <Play aria-hidden className="size-5 fill-current" />}
        </button>
        <button
          type="button"
          onClick={listen}
          className="absolute bottom-4 left-[72px] flex h-11 items-center gap-2 rounded-full bg-white px-4 text-[14px] font-bold text-ink shadow-[0_4px_14px_rgb(0_0_0/.25)] transition-colors hover:bg-lime"
        >
          {speaking ? <Square aria-hidden className="size-4 fill-current" /> : <Volume2 aria-hidden className="size-5" />}
          {speaking ? "Stop" : "Listen"}
        </button>
      </div>
      <div className="p-6 sm:p-7">
        <div aria-hidden="true" className={cn("flex gap-2", !speaking && "invisible")}>
          {lines.map((l, i) => (
            <span key={l} className={cn("h-1 flex-1 rounded-full transition-colors duration-300", i <= step ? "bg-lime" : "bg-white/25")} />
          ))}
        </div>
        {/* All lines share one cell, so the panel is always as tall as the longest and never jumps. */}
        <div className="mt-5 grid grid-cols-1 items-center">
          {lines.map((l, i) => (
            <p
              key={l}
              className={cn(
                "col-start-1 row-start-1 text-[18px] font-bold leading-snug sm:text-[20px]",
                i === step ? "transition-opacity duration-300" : "opacity-0"
              )}
            >
              {l}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
