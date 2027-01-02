import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "accent" | "brand" | "ink" | "soft" | "outline";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 font-bold transition-transform duration-200 hover:-translate-y-0.5";

const variants: Record<Variant, string> = {
  accent: "border-accent bg-accent text-ink",
  brand: "border-brand bg-brand text-onbrand",
  ink: "border-ink bg-ink text-white",
  soft: "border-soft bg-soft text-ink",
  outline: "border-current bg-transparent",
};

const sizes: Record<Size, string> = {
  md: "min-h-[44px] px-5 text-base",
  lg: "min-h-[50px] px-5 text-[14px] sm:px-7",
};

type Props = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
} & (({ href: string } & Omit<ComponentProps<"a">, "href">) | ({ href?: undefined } & ComponentProps<"button">));

export function Button({ variant = "accent", size = "lg", className, children, ...rest }: Props) {
  const cls = cn(base, variants[variant], sizes[size], className);

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...a } = rest as { href: string } & ComponentProps<"a">;
    return /^(https?:|mailto:|#)/.test(href) ? (
      <a href={href} className={cls} {...a}>
        {children}
      </a>
    ) : (
      <Link href={href} className={cls} {...(a as object)}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} {...(rest as ComponentProps<"button">)}>
      {children}
    </button>
  );
}
