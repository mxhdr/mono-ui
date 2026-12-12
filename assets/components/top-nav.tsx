"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export type NavItem = { href: string; label: string };

type TopNavProps = { product: string; items: NavItem[]; actions?: React.ReactNode };

export function TopNav({ product, items, actions }: TopNavProps) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 px-4 sm:flex-nowrap sm:px-6">
        <Link href="/" className="flex h-14 items-center text-sm font-semibold">{product}</Link>
        <nav aria-label="Main" className="order-last w-full overflow-x-auto pb-2 sm:order-none sm:w-auto sm:pb-0">
          <ul className="flex gap-1 p-1">
            {items.map(({ href, label }) => {
              const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
              return (
                <li key={href} className="shrink-0">
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "mono-pill mono-press inline-flex h-9 items-center whitespace-nowrap rounded-full px-4 text-[13px] font-medium pointer-coarse:h-11",
                      active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        {actions && <div className="ml-auto flex items-center gap-2">{actions}</div>}
      </div>
    </header>
  );
}
