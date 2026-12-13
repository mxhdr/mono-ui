"use client";
import {
  useState,
  useRef,
  type ReactNode,
  type ComponentProps,
  type CSSProperties,
} from "react";
import {
  CheckIcon,
  ChevronRightIcon,
  ChevronLeftIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  GrabberIcon,
  EyeIcon,
  EyeClosedIcon,
  LockIcon,
} from "@primer/octicons-react";
import { Button } from "./button";
import { cn } from "./utils";

export function Slider({
  label,
  value,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  unit = "",
  ...rest
}: Omit<
  ComponentProps<"input">,
  "type" | "value" | "defaultValue" | "onChange" | "min" | "max" | "step"
> & {
  label: string;
  value: number;
  onValueChange: (n: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
}) {
  const progress =
    max > min
      ? Math.min(100, Math.max(0, (100 * (value - min)) / (max - min)))
      : 0;
  return (
    <label className="mono-slider">
      <span>
        {label}
        <output>
          {value}
          {unit}
        </output>
      </span>
      <span
        className="mono-range"
        style={{ "--progress": progress + "%" } as CSSProperties}
      >
        <input
          {...rest}
          type="range"
          aria-label={label}
          aria-valuetext={value + unit}
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onValueChange(e.currentTarget.valueAsNumber)}
        />
        <i aria-hidden="true" />
      </span>
    </label>
  );
}
export function PasswordField({
  label,
  className,
  ...props
}: Omit<ComponentProps<"input">, "type"> & { label: string }) {
  const [show, set] = useState(false);
  return (
    <div className={cn("mono-password glass mono-field", className)}>
      <LockIcon />
      <input {...props} aria-label={label} type={show ? "text" : "password"} />
      <button
        type="button"
        className="mono-icon mono-press"
        aria-label={show ? "Hide password" : "Show password"}
        onClick={() => set(!show)}
      >
        {show ? <EyeClosedIcon /> : <EyeIcon />}
      </button>
    </div>
  );
}
export type Option = { value: string; label: string; disabled?: boolean };
export function SelectableList({
  label,
  items,
  value,
  onValueChange,
}: {
  label: string;
  items: Option[];
  value: string;
  onValueChange: (v: string) => void;
}) {
  return (
    <div className="mono-list" role="group" aria-label={label}>
      {items.map((i) => (
        <button
          type="button"
          className="mono-row mono-press mono-list-item"
          key={i.value}
          disabled={i.disabled}
          aria-pressed={value === i.value}
          onClick={() => onValueChange(i.value)}
        >
          {i.label}
          {value === i.value && <CheckIcon />}
        </button>
      ))}
    </div>
  );
}
export function ReorderList({
  items,
  onReorder,
  label,
}: {
  items: Option[];
  onReorder: (items: Option[]) => void;
  label: string;
}) {
  const drag = useRef(-1);
  function move(a: number, b: number) {
    if (a < 0 || b < 0 || b >= items.length || a === b) return;
    const n = items.slice();
    n.splice(b, 0, ...n.splice(a, 1));
    onReorder(n);
  }
  return (
    <ol className="mono-list" aria-label={label}>
      {items.map(({ value, label }, i) => (
        <li
          key={value}
          className="mono-list-item mono-drop mono-reorder"
          draggable
          onDragStart={(e) => {
            drag.current = i;
            e.dataTransfer.setData("text/plain", label);
          }}
          onDragEnd={(e) => {
            drag.current = -1;
            e.currentTarget.parentElement
              ?.querySelectorAll("[data-drop]")
              .forEach((el) => el.removeAttribute("data-drop"));
          }}
          onDragOver={(e) => {
            if (drag.current < 0) return;
            e.preventDefault();
            e.currentTarget.dataset.drop =
              i > drag.current ? "after" : "before";
          }}
          onDragLeave={(e) => delete e.currentTarget.dataset.drop}
          onDrop={(e) => {
            e.preventDefault();
            delete e.currentTarget.dataset.drop;
            move(drag.current, i);
          }}
        >
          <GrabberIcon className="mono-handle" />
          <span className="mono-wrap mr-auto">{label}</span>
          {[-1, 1].map((dir) => (
            <button
              key={dir}
              type="button"
              className="mono-icon mono-press"
              aria-label={"Move " + label + (dir < 0 ? " up" : " down")}
              aria-disabled={i + dir < 0 || i + dir >= items.length}
              onClick={() => move(i, i + dir)}
            >
              {dir < 0 ? <ArrowUpIcon /> : <ArrowDownIcon />}
            </button>
          ))}
        </li>
      ))}
    </ol>
  );
}
export function Pagination({
  page,
  count,
  onPageChange,
}: {
  page: number;
  count: number;
  onPageChange: (page: number) => void;
}) {
  const start = Math.max(1, Math.min(page - 2, count - 4));
  return (
    <nav className="mono-pages" aria-label="Pagination">
      <Button
        size="icon"
        variant="ghost"
        disabled={page <= 1}
        aria-label="Previous"
        onClick={() => onPageChange(page - 1)}
      >
        <ChevronLeftIcon />
      </Button>
      {Array.from({ length: Math.min(count, 5) }, (_, i) => start + i).map(
        (n) => (
          <button
            type="button"
            key={n}
            className="mono-icon mono-pill mono-press"
            aria-current={n === page ? "page" : undefined}
            onClick={() => onPageChange(n)}
          >
            {n}
          </button>
        ),
      )}
      <Button
        size="icon"
        variant="ghost"
        disabled={page >= count}
        aria-label="Next"
        onClick={() => onPageChange(page + 1)}
      >
        <ChevronRightIcon />
      </Button>
    </nav>
  );
}
export function Breadcrumbs({
  items,
  label = "Breadcrumb",
}: {
  items: { label: string; href?: string; onClick?: () => void }[];
  label?: string;
}) {
  return (
    <nav className="mono-pages" aria-label={label}>
      {items.map(({ label, href, onClick }, i) => (
        <span key={i} className="mono-cluster">
          {i > 0 && <ChevronRightIcon />}
          {i === items.length - 1 ? (
            <span aria-current="page">{label}</span>
          ) : href ? (
            <a href={href}>{label}</a>
          ) : (
            <button type="button" className="mono-press" onClick={onClick}>
              {label}
            </button>
          )}
        </span>
      ))}
    </nav>
  );
}
export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      aria-hidden="true"
      className={cn("mono-skeleton h-3.5 w-full", className)}
    />
  );
}
export function EmptyState({
  title,
  description,
  children,
}: {
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="grid justify-items-center gap-3 text-center">
      <div>{title}</div>
      {description && <p className="text-muted-foreground">{description}</p>}
      {children}
    </div>
  );
}
export function Media({ className, ...props }: ComponentProps<"span">) {
  return <span {...props} className={cn("mono-media block", className)} />;
}
export function PageFade({ children, className }: ComponentProps<"div">) {
  return <div className={cn("mono-page", className)}>{children}</div>;
}
export function Collapse({
  open,
  children,
  width = "16rem",
}: {
  open: boolean;
  children: ReactNode;
  width?: string;
}) {
  return (
    <div
      className="mono-collapse"
      data-state={open ? "open" : "closed"}
      inert={!open}
      style={{ "--mono-size": width } as CSSProperties}
    >
      {children}
    </div>
  );
}

export function LineChart({
  points,
  label,
}: {
  points: number[];
  label: string;
}) {
  const [active, set] = useState<number>();
  if (!points.length) return <EmptyState title="No data" />;
  const hi = Math.max(...points),
    lo = Math.min(0, ...points),
    last = points.length - 1;
  const x = (i: number) => (last ? 6 + (i * 288) / last : 150),
    y = (v: number) => 100 - (90 * (v - lo)) / (hi - lo || 1);
  const index = Math.min(active ?? last, last);
  return (
    <div className="mono-chart">
      <div>
        <span>{label}</span>
        <strong>{points[index]}</strong>
      </div>
      <svg
        viewBox="0 0 300 110"
        role="img"
        aria-label={label + " values " + points.join(", ")}
      >
        {[15, 55, 95].map((y) => (
          <path
            key={y}
            d={"M0 " + y + "h300"}
            stroke="var(--line)"
            strokeDasharray="4 4"
          />
        ))}
        <polyline
          points={points.map((v, i) => x(i) + "," + y(v)).join(" ")}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx={x(index)} cy={y(points[index])} r="4" fill="currentColor" />
      </svg>
      <input
        type="range"
        min="0"
        max={last}
        aria-label={label + " point"}
        aria-valuetext={String(points[index])}
        value={index}
        onChange={(e) => set(+e.target.value)}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          set(
            Math.max(
              0,
              Math.min(
                last,
                Math.round(((e.clientX - r.left) / r.width) * last),
              ),
            ),
          );
        }}
      />
    </div>
  );
}
