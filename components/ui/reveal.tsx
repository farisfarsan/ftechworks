import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/* Slides content up as it scrolls into view (see .reveal in globals.css). */
export function Reveal({ className, ...rest }: ComponentProps<"div">) {
  return <div className={cn("reveal", className)} {...rest} />;
}
