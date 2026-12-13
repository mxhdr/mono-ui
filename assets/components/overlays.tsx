"use client";
import { type ComponentProps, type ReactNode, type ReactElement } from "react";
import { Dialog as D } from "@base-ui/react/dialog";
import { Menu as M } from "@base-ui/react/menu";
import { Select as S } from "@base-ui/react/select";
import { Tooltip as T } from "@base-ui/react/tooltip";
import { Popover as P } from "@base-ui/react/popover";
import { CheckIcon, ChevronDownIcon, XIcon } from "@primer/octicons-react";
import { Dropdown } from "./dropdown";
import type { Option } from "./patterns";
import { cn } from "./utils";
type Colors = ComponentProps<typeof Dropdown>["colors"];
export function Menu({
  trigger,
  items,
  colors,
}: {
  trigger: ReactNode;
  items: {
    label: string;
    icon?: ReactNode;
    disabled?: boolean;
    onSelect: () => void;
  }[];
  colors?: Colors;
}) {
  return (
    <M.Root>
      <M.Trigger className="mono-outline mono-trigger mono-action">
        {trigger}
        <ChevronDownIcon />
      </M.Trigger>
      <Dropdown kind="menu" colors={colors}>
        {items.map((item) => (
          <M.Item
            key={item.label}
            className="mono-option"
            disabled={item.disabled}
            onClick={item.onSelect}
          >
            {item.icon}
            {item.label}
          </M.Item>
        ))}
      </Dropdown>
    </M.Root>
  );
}
export function Select({
  label,
  options,
  value,
  onValueChange,
  placeholder = "Select",
  name,
  disabled,
  colors,
  style,
}: {
  label: string;
  options: Option[];
  value: string | null;
  onValueChange: (v: string) => void;
  placeholder?: string;
  name?: string;
  disabled?: boolean;
  colors?: Colors;
  style?: React.CSSProperties;
}) {
  return (
    <S.Root
      items={options}
      value={value}
      name={name}
      disabled={disabled}
      onValueChange={(v) => {
        if (v !== null) onValueChange(v);
      }}
    >
      <S.Trigger
        aria-label={label}
        className="mono-action mono-trigger mono-field glass mono-select"
        style={style}
      >
        <S.Value placeholder={placeholder} />
        <ChevronDownIcon />
      </S.Trigger>
      <Dropdown kind="select" colors={colors}>
        {options.map((v) => (
          <S.Item
            key={v.value}
            value={v.value}
            disabled={v.disabled}
            className="mono-option"
          >
            <S.ItemText>{v.label}</S.ItemText>
            <S.ItemIndicator>
              <CheckIcon />
            </S.ItemIndicator>
          </S.Item>
        ))}
      </Dropdown>
    </S.Root>
  );
}
type Edge = "left" | "right" | "bottom" | "top";
type LayerProps = {
  title: ReactNode;
  children: ReactNode;
  side?: Edge;
  className?: string;
};
export function DialogSurface({
  title,
  children,
  side,
  className,
}: LayerProps) {
  return (
    <D.Portal>
      <D.Backdrop className="mono-shade mono-scrim" />
      <D.Popup
        data-edge={side}
        className={cn(
          "mono-layer",
          side ? "mono-drawer" : "mono-modal",
          className,
        )}
      >
        <header>
          <D.Title>{title}</D.Title>
          <D.Close className="mono-icon mono-press" aria-label="Close">
            <XIcon />
          </D.Close>
        </header>
        {children}
      </D.Popup>
    </D.Portal>
  );
}
type OverlayProps = LayerProps & {
  trigger: ReactElement;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};
export function Dialog({
  trigger,
  open,
  onOpenChange,
  ...surface
}: Omit<OverlayProps, "side">) {
  return (
    <D.Root open={open} onOpenChange={onOpenChange}>
      <D.Trigger render={trigger} />
      <DialogSurface {...surface} />
    </D.Root>
  );
}
export function Drawer({
  trigger,
  open,
  onOpenChange,
  side = "right",
  ...surface
}: OverlayProps) {
  return (
    <D.Root open={open} onOpenChange={onOpenChange}>
      <D.Trigger render={trigger} />
      <DialogSurface {...surface} side={side} />
    </D.Root>
  );
}
export const DialogClose = D.Close;
export const DialogDescription = D.Description;
export function Tooltip({
  label,
  children,
  delay = 150,
}: {
  label: ReactNode;
  children: ReactElement;
  delay?: number;
}) {
  return (
    <T.Root>
      <T.Trigger delay={delay} render={children} />
      <T.Portal>
        <T.Positioner className="z-20" sideOffset={6}>
          <T.Popup className="mono-float glass-overlay mono-popup text-xs px-3 py-2">
            {label}
          </T.Popup>
        </T.Positioner>
      </T.Portal>
    </T.Root>
  );
}
export function Popover({
  label,
  trigger,
  children,
}: {
  label: string;
  trigger: ReactElement;
  children: ReactNode;
}) {
  return (
    <P.Root>
      <P.Trigger render={trigger} />
      <P.Portal>
        <P.Positioner sideOffset={6} collisionPadding={10} className="z-20">
          <P.Popup
            aria-label={label}
            className="mono-float glass-overlay mono-popup mono-menu p-4"
          >
            {children}
          </P.Popup>
        </P.Positioner>
      </P.Portal>
    </P.Root>
  );
}
export function Toast({ children }: { children: ReactNode }) {
  return (
    <div
      role="status"
      className="mono-toast glass-overlay"
      data-open={!!children}
    >
      {children}
    </div>
  );
}
