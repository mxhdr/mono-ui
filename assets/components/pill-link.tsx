import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** A single link. The caller supplies its destination, current state and placement. */
export function PillLink({ className, ...props }: ComponentProps<"a"> & { href: string }) {
  return (
    <a
      {...props}
      className={cn(
        "mono-pill mono-press inline-flex min-h-9 items-center justify-center whitespace-nowrap rounded-full px-4 text-[13px] font-medium pointer-coarse:min-h-11",
        props["aria-current"] === "page"
          ? "text-foreground"
          : "text-muted-foreground hover:text-foreground",
        className,
      )}
    />
  );
}
