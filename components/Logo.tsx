import Image from "next/image";
import { cn } from "@/lib/utils";

/** FTW. mark: black with a green dot, or lime with a white dot for dark backgrounds. */
export function Logo({ className, priority, lime }: { className?: string; priority?: boolean; lime?: boolean }) {
  return (
    <Image
      src={lime ? "/logo-lime.png" : "/logo-ink.png"}
      alt="Ftechworks"
      width={640}
      height={146}
      priority={priority}
      className={cn("w-auto", className)}
    />
  );
}
