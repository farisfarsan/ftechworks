"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { scrollToHash, scrollToHashOnLoad } from "@/lib/scrollToHash";
import { SERVICES } from "@/lib/services";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
];

const iconBtn = "grid h-12 w-12 place-items-center rounded-full bg-soft text-ink";

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  // Focus trap + scroll lock while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const opener = openerRef.current;
    document.body.style.overflow = "hidden";
    const focusables = drawerRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
    focusables?.[0]?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") return setOpen(false);
      if (e.key !== "Tab" || !focusables?.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      opener?.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    scrollToHashOnLoad();
    setOpen(false);
  }, [pathname]);

  // On the home page, section links scroll in place instead of navigating.
  const onNav = (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (open) {
      setOpen(false);
      document.body.style.overflow = "";
    }
    if (pathname !== "/") return;
    if (href.startsWith("/#")) scrollToHash(e, href.slice(1));
    if (href === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const isActive = (href: string) =>
    href === pathname || (href === "/services" && SERVICES.some((s) => s.href === pathname));

  return (
    <>
      <header className="sticky top-0 z-50 bg-bg/90 backdrop-blur-lg">
        <nav aria-label="Primary" className="container flex h-[76px] items-center justify-between gap-4">
          <Link href="/" aria-label="Ftechworks home" className="shrink-0 py-2">
            <Logo priority className="h-[26px]" />
          </Link>

          <ul className="hidden items-center text-base font-semibold lg:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={onNav(l.href)}
                  aria-current={l.href === pathname ? "page" : undefined}
                  className={cn("block px-4 py-3 decoration-accent decoration-[3px] underline-offset-8 hover:underline", isActive(l.href) && "underline")}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <Button href="/#contact" onClick={onNav("/#contact")} variant="ink" size="md" className="max-[359px]:hidden">
              Start a project
            </Button>
            <button
              ref={openerRef}
              type="button"
              className={cn(iconBtn, "lg:hidden")}
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <div
          id="mobile-menu"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[70] overflow-y-auto bg-brand pb-12 text-onbrand lg:hidden"
        >
          <div className="container flex h-[76px] items-center justify-between">
            <Logo lime className="h-[26px]" />
            <button type="button" className={iconBtn} onClick={() => setOpen(false)} aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="container pt-6">
            <ul className="wide text-[30px] font-extrabold leading-tight tracking-[-0.025em]">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={onNav(l.href)} className="block py-1.5">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-8 border-t border-white/35 pt-6 text-lg font-semibold">
              {SERVICES.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} onClick={onNav(s.href)} className="block py-2.5">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
