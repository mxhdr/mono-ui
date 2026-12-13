"use client";
import { useId, useState, type ComponentProps, type ReactNode } from "react";
import { InfoIcon, SyncIcon } from "@primer/octicons-react";
import { cn } from "./utils";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return (
    <input
      {...props}
      className={cn(
        "glass mono-field min-h-10 min-w-0 px-4 text-sm",
        className,
      )}
    />
  );
}

export function Textarea({
  label,
  id,
  className,
  ...props
}: ComponentProps<"textarea"> & { label: string }) {
  const auto = useId();
  return (
    <div className="mono-field-group">
      <label className="w-fit" htmlFor={id ?? auto}>
        {label}
      </label>
      <textarea
        rows={3}
        {...props}
        id={id ?? auto}
        className={cn(
          "mono-field glass min-w-0 resize-y px-4 py-3 text-sm",
          className,
        )}
      />
    </div>
  );
}

export function Badge({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      {...props}
      className={cn(
        "glass inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium",
        className,
      )}
    />
  );
}
export function Avatar({
  name,
  src,
  size = 36,
}: {
  name: string;
  src?: string;
  size?: number;
}) {
  const [failed, setFailed] = useState<string>();
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => Array.from(w)[0])
    .join("")
    .toUpperCase();
  return (
    <span
      role="img"
      aria-label={name}
      style={{ width: size, height: size }}
      className="inline-grid place-items-center shrink-0 rounded-full overflow-hidden bg-secondary text-xs font-semibold"
    >
      {src && src !== failed ? (
        <img
          className="size-full object-cover"
          alt=""
          src={src}
          onError={() => setFailed(src)}
        />
      ) : (
        initials
      )}
    </span>
  );
}
export function Progress({ value, label }: { value: number; label: string }) {
  const amount = Math.min(100, Math.max(0, value));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={amount}
      className="mono-progress"
    >
      <span style={{ transform: "scaleX(" + amount / 100 + ")" }} />
    </div>
  );
}
export function Spinner({ label = "Loading" }: { label?: string }) {
  return (
    <span role="status" className="mono-cluster">
      <SyncIcon aria-hidden className="motion-safe:animate-spin" />
      <span className="sr-only">{label}</span>
    </span>
  );
}
export function Alert({
  title,
  children,
  urgent = false,
}: {
  title: ReactNode;
  children: ReactNode;
  urgent?: boolean;
}) {
  return (
    <div
      className="flex items-start gap-3 text-sm"
      role={urgent ? "alert" : "status"}
    >
      <InfoIcon className="mt-0.5 shrink-0" />
      <div className="mono-wrap">
        <strong className="font-semibold">{title}</strong>
        <div className="mt-1 text-muted-foreground">{children}</div>
      </div>
    </div>
  );
}
export function Separator({ className, ...props }: ComponentProps<"hr">) {
  return <hr {...props} className={cn("mono-divider", className)} />;
}
