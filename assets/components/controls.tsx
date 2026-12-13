"use client";
import { useId, type ComponentProps, type ReactNode } from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { cn } from "./utils";

type ChoiceProps = Omit<ComponentProps<"input">, "type" | "role">;
export function Checkbox({ className, ...props }: ChoiceProps) {
  return (
    <input
      {...props}
      type="checkbox"
      className={cn("mono-choice", className)}
    />
  );
}
export function Radio({ className, ...props }: ChoiceProps) {
  return (
    <input {...props} type="radio" className={cn("mono-choice", className)} />
  );
}
export function Switch({ className, ...props }: ChoiceProps) {
  return (
    <input
      {...props}
      type="checkbox"
      role="switch"
      className={cn("mono-switch", className)}
    />
  );
}
export function TextField({
  id,
  label,
  className,
  ...props
}: ComponentProps<"input"> & { label: string }) {
  const uid = useId();
  return (
    <div className="mono-field-group">
      <label className="w-fit" htmlFor={id ?? uid}>
        {label}
      </label>
      <input
        {...props}
        id={id ?? uid}
        className={cn(
          "mono-field glass min-h-10 min-w-0 px-4 text-sm",
          className,
        )}
      />
    </div>
  );
}
export function Tabs({
  items,
  label,
  panelClassName,
  ...props
}: Omit<ComponentProps<typeof BaseTabs.Root>, "children" | "orientation"> & {
  items: { value: string; label: ReactNode; content: ReactNode }[];
  label: string;
  panelClassName?: string;
}) {
  return (
    <BaseTabs.Root defaultValue={items[0]?.value} {...props}>
      <BaseTabs.List aria-label={label} className="mono-tabs">
        <BaseTabs.Indicator className="mono-tab-thumb" />
        {items.map((item) => (
          <BaseTabs.Tab key={item.value} value={item.value}>
            {item.label}
          </BaseTabs.Tab>
        ))}
      </BaseTabs.List>
      {items.map((item) => (
        <BaseTabs.Panel
          key={item.value}
          value={item.value}
          className={panelClassName}
        >
          {item.content}
        </BaseTabs.Panel>
      ))}
    </BaseTabs.Root>
  );
}
export function Table({ className, ...props }: ComponentProps<"table">) {
  return (
    <table
      {...props}
      className={cn("mono-table w-full text-left", className)}
    />
  );
}
export function TableRow({ className, ...props }: ComponentProps<"tr">) {
  return <tr {...props} className={cn("mono-row", className)} />;
}
