import { cn } from "@/lib/utils";

type PanelProps = Omit<React.ComponentProps<"section">, "title"> & {
  title?: string;
  description?: string;
  action?: React.ReactNode;
};

/** The one card level. Never place a Panel inside a Panel. */
export function Panel({ title, description, action, className, children, ...props }: PanelProps) {
  const hasHeading = title || description;
  return (
    <section className={cn("surface min-w-0 rounded-card p-5", className)} {...props}>
      {(hasHeading || action) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          {hasHeading && (
            <div className="mono-wrap min-w-0 flex-auto">
              {title && <h2 className="text-sm font-semibold">{title}</h2>}
              {description && <p className="text-[13px] text-muted-foreground">{description}</p>}
            </div>
          )}
          {action && <div className="min-w-0 max-w-full">{action}</div>}
        </div>
      )}
      {children}
    </section>
  );
}
