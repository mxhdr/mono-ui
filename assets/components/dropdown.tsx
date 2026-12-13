"use client";
import { Menu } from "@base-ui/react/menu";
import { Select } from "@base-ui/react/select";
import type { CSSProperties, ReactNode } from "react";

type DropdownProps = {
  kind: "menu" | "select";
  children: ReactNode;
  colors?: { background?: string; text?: string; hover?: string };
};

/** Render inside the corresponding Menu.Root or Select.Root. */
export function Dropdown({ kind, children, colors }: DropdownProps) {
  const surface = {
    className: "mono-dropdown mono-menu glass-overlay mono-popup",
    style: {
      "--dropdown-bg": colors?.background,
      "--dropdown-fg": colors?.text,
      "--dropdown-hover": colors?.hover,
    } as CSSProperties,
    children,
  };
  const position = { sideOffset: 6, className: "z-10" };
  return kind === "select" ? (
    <Select.Portal>
      <Select.Positioner {...position} alignItemWithTrigger={false}>
        <Select.Popup {...surface} />
      </Select.Positioner>
    </Select.Portal>
  ) : (
    <Menu.Portal>
      <Menu.Positioner {...position}>
        <Menu.Popup {...surface} />
      </Menu.Positioner>
    </Menu.Portal>
  );
}
