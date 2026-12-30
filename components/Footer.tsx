import Link from "next/link";
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { Logo } from "@/components/Logo";
import { SERVICES } from "@/lib/services";
import { CONTACT_EMAIL, CONTACT_PHONES, SOCIAL_LINKS, waLink } from "@/lib/siteConfig";

const SOCIAL_ICONS = { LinkedIn: LinkedInIcon, Instagram: InstagramIcon, Facebook: FacebookIcon };

type FooterLink = { href: string; label: string };

const PAGES: FooterLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
];

/* The home page's own sections, in the order they appear there. */
const SECTIONS: FooterLink[] = [
  { href: "/#impact", label: "Our impact" },
  { href: "/#why", label: "Why Ftechworks" },
  { href: "/#products", label: "Our software" },
  { href: "/#faq", label: "Common questions" },
  { href: "/#contact", label: "Contact" },
];

const lnk = "py-1.5 text-white/80 transition-colors hover:text-lime";
const round = "grid shrink-0 place-items-center rounded-full bg-white/10 transition-colors hover:bg-lime hover:text-ink";

function Head({ children }: { children: string }) {
  return (
    <p className="mb-3 flex items-center gap-2.5 font-label text-[17px] font-semibold">
      <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-[3px] bg-lime" />
      {children}
    </p>
  );
}

function LinkList({ title, links, className }: { title: string; links: FooterLink[]; className?: string }) {
  return (
    <nav aria-label={title} className={className}>
      <Head>{title}</Head>
      <ul>
        {links.map((l) => (
          <li key={l.href} className="flex">
            <Link href={l.href} className={lnk}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container pt-16 md:pt-20">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8 border-b border-white/20 pb-12">
          <div>
            <Logo lime className="h-[44px]" />
            <p className="mt-6 max-w-md text-lg text-white/80">
              Websites, apps, AI, branding, marketing and video from one founder-led team.
            </p>
          </div>
          <div className="flex gap-2.5">
            {SOCIAL_LINKS.map((s) => {
              const Icon = SOCIAL_ICONS[s.label as keyof typeof SOCIAL_ICONS];
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={`Ftechworks on ${s.label}`}
                  className={`${round} h-12 w-12`}
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 py-12 md:grid-cols-3 lg:grid-cols-[1.1fr_.8fr_1fr_1.3fr]">
          {/* On phones the two short lists stack beside this long one. */}
          <LinkList title="Services" links={SERVICES} className="max-md:row-span-2" />
          <LinkList title="Pages" links={PAGES} />
          <LinkList title="Home page" links={SECTIONS} />
          <div className="max-lg:col-span-full">
            <Head>Call or WhatsApp</Head>
            <ul className="md:max-w-[340px]">
              {CONTACT_PHONES.map((p) => (
                <li key={p.wa} className="flex items-center gap-3 border-b border-white/15 py-1.5">
                  <a href={`tel:+${p.wa}`} className={`${lnk} flex flex-1 gap-4 whitespace-nowrap`}>
                    <span className="w-12 font-semibold text-white">{p.country}</span>
                    {p.display}
                  </a>
                  <a href={waLink(p.wa)} target="_blank" rel="noopener" aria-label={`WhatsApp ${p.display}`} className={`${round} h-10 w-10`}>
                    <WhatsAppIcon className="h-[18px] w-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
            <a href={`mailto:${CONTACT_EMAIL}`} className={`${lnk} mt-2 inline-block font-semibold`}>
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>

        <p className="border-t border-white/20 pb-24 pt-6 text-[12px] text-white/80 sm:pb-8">
          © {new Date().getFullYear()} Ftechworks. A founder replies within 12 hours. Available worldwide.
        </p>
      </div>
    </footer>
  );
}
