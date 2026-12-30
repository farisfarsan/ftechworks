import ServicePageLayout from "@/components/ServicePageLayout";
import AppWork from "@/components/sections/AppWork";
import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata(
  "UI/UX & App Development",
  "Cross-platform mobile apps, user-centred UI/UX design and end-to-end MVP builds: from the first wireframe to a live product real users can try.",
  "/uiux-app"
);

export default function UiuxAppPage() {
  return (
    <ServicePageLayout
      path="/uiux-app"
      eyebrow="UI/UX and app design"
      title="Apps people actually enjoy using."
      subtitle="Cross-platform mobile apps, user-centred UI/UX design and end-to-end MVP builds: from the first wireframe to a live product real users can try."
      intro={[
        "We design and build cross-platform mobile apps that feel good to use: smooth UI, push notifications and offline support, running from a single codebase on both iOS and Android.",
        "Design and engineering happen together: wireframes and interactive prototypes map the user journey before a line of production code is written, so what ships is something real users can actually try, not a prototype that stalls at demo stage.",
      ]}
      services={[
        {
          title: "Mobile app development",
          desc: "Cross-platform iOS and Android apps: smooth UI, push notifications, offline support, connected to your backend API.",
          tags: ["Flutter", "React Native", "Expo"],
        },
        {
          title: "UI/UX design",
          desc: "User-centred digital experiences focused on conversion, accessibility and engagement.",
          tags: ["Figma", "Wireframing", "Prototyping", "User Research"],
        },
        {
          title: "MVP build (end-to-end)",
          desc: "Idea to live product in 4 to 8 weeks. We scope the core features, cut the rest, and ship something real users can try.",
          tags: ["Idea to Launch", "UI/UX Included", "Post-Launch Support"],
        },
      ]}
      deliverables={[
        "Cross-platform iOS and Android apps from a single codebase",
        "Smooth UI with push notifications and offline support",
        "Backend API integration",
        "Wireframes, interactive prototypes and user research",
        "Accessible, conversion-focused UI/UX design",
        "End-to-end MVP builds: idea to live product in 4 to 8 weeks",
        "Full documentation, unit tests and a deployment guide",
        "Two weeks of post-launch support",
      ]}
      stack={["Flutter", "React Native", "Expo", "Figma", "Wireframing", "Prototyping", "User Research"]}
      work={<AppWork />}
      ctaTitle="Got an app idea?"
      ctaBody="Tell us what you're building. We reply within 12 hours with honest advice and a clear plan."
    />
  );
}
