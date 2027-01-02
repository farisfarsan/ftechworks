import Image from "next/image";
import { cn } from "@/lib/utils";

/** FTW mark: violet, or off-white for dark and violet backgrounds. */
export function Logo({ className, priority, light }: { className?: string; priority?: boolean; light?: boolean }) {
  return (
    <Image
      src={light ? "/logo-light.png" : "/logo-violet.png"}
      alt="Ftechworks"
      width={640}
      height={146}
      priority={priority}
      className={cn("w-auto", className)}
    />
  );
}
