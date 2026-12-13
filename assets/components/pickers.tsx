"use client";
import { useState, useId } from "react";
import { Popover } from "@base-ui/react/popover";
import { DayPicker } from "react-day-picker";
import {
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronDownIcon,
  ClockIcon,
} from "@primer/octicons-react";
import { Button } from "./button";
type PickerProps<T> = {
  value?: T;
  onValueChange: (value: T | undefined) => void;
  label?: string;
  name?: string;
  disabled?: boolean;
};
export function DatePicker({
  value: date,
  onValueChange: setDate,
  label = "Select date",
  name,
  disabled,
}: PickerProps<Date>) {
  const [open, setOpen] = useState(false);
  return (
    <>
      {name && (
        <input
          type="hidden"
          disabled={disabled}
          name={name}
          value={
            date
              ? [
                  date.getFullYear(),
                  String(date.getMonth() + 1).padStart(2, "0"),
                  String(date.getDate()).padStart(2, "0"),
                ].join("-")
              : ""
          }
        />
      )}
      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger
          disabled={disabled}
          className="mono-picker-field mono-trigger mono-field glass"
          aria-label={date ? label + ", " + date.toDateString() : label}
        >
          <CalendarIcon />
          <span>
            {date
              ? date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
              : label}
          </span>
          <ChevronDownIcon />
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner
            className="z-20"
            sideOffset={6}
            collisionPadding={10}
          >
            <Popover.Popup
              aria-label="Choose date"
              className="mono-float mono-popup mono-menu glass-overlay mono-picker mono-scroll"
            >
              <DayPicker
                autoFocus
                required
                mode="single"
                selected={date}
                defaultMonth={date}
                showOutsideDays
                fixedWeeks
                components={{
                  Chevron: ({ orientation }) =>
                    orientation === "left" ? (
                      <ChevronLeftIcon />
                    ) : (
                      <ChevronRightIcon />
                    ),
                }}
                onSelect={(d) => {
                  if (d) setDate(d);
                  setOpen(false);
                }}
              />
              <div className="mono-picker-actions">
                <button
                  type="button"
                  className="mono-picker-clear mono-press mono-ghost mono-fade"
                  onClick={() => {
                    setDate(undefined);
                    setOpen(false);
                  }}
                >
                  Clear
                </button>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    setDate(new Date());
                    setOpen(false);
                  }}
                >
                  Today
                </Button>
              </div>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    </>
  );
}
export function TimePicker({
  value,
  onValueChange,
  label = "Select time",
  name,
  disabled,
}: PickerProps<string>) {
  const id = useId();
  const [draft, update] = useState(["09", "00", "AM"]);
  const [h, m] = (value || "").split(":").map(Number);
  const time = value
    ? [
        String(h % 12 || 12).padStart(2, "0"),
        String(m).padStart(2, "0"),
        h >= 12 ? "PM" : "AM",
      ]
    : undefined;
  function setTime(t?: string[]) {
    onValueChange(
      t
        ? String((Number(t[0]) % 12) + (t[2] === "PM" ? 12 : 0)).padStart(
            2,
            "0",
          ) +
            ":" +
            t[1]
        : undefined,
    );
  }
  return (
    <>
      {name && (
        <input
          type="hidden"
          name={name}
          value={value || ""}
          disabled={disabled}
        />
      )}
      <Popover.Root
        onOpenChange={(v) => {
          if (v) update(time || ["09", "00", "AM"]);
        }}
      >
        <Popover.Trigger
          disabled={disabled}
          className="mono-picker-field mono-trigger mono-field glass"
          aria-label={time ? label + ", " + time.join(" ") : label}
        >
          <ClockIcon />
          <span>{time ? time[0] + ":" + time[1] + " " + time[2] : label}</span>
          <ChevronDownIcon />
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner
            className="z-20"
            sideOffset={6}
            collisionPadding={10}
          >
            <Popover.Popup
              aria-label="Choose time"
              className="mono-float mono-popup mono-menu glass-overlay mono-picker mono-scroll"
            >
              <div className="mono-clock-grid">
                {["Hour", "Minute", "Period"].map((label, i) => (
                  <div role="radiogroup" aria-label={label} key={label}>
                    <div className="mono-clock-heading">{label}</div>
                    <div
                      className="mono-scroll mono-clock-list"
                      ref={(node) => {
                        if (node && !node.dataset.ready) {
                          const item =
                            node.querySelector("input:checked")?.parentElement;
                          if (item) {
                            node.scrollTop =
                              item.offsetTop -
                              (node.clientHeight - item.offsetHeight) / 2;
                            node.dataset.ready = "yes";
                          }
                        }
                      }}
                    >
                      {(i === 2
                        ? ["AM", "PM"]
                        : Array.from({ length: i ? 60 : 12 }, (_, j) =>
                            String(i ? j : j + 1).padStart(2, "0"),
                          )
                      ).map((v) => (
                        <label key={v}>
                          <input
                            className="sr-only"
                            type="radio"
                            name={id + label}
                            checked={draft[i] === v}
                            value={v}
                            onChange={() =>
                              update((prev) =>
                                prev.map((a, k) => (k === i ? v : a)),
                              )
                            }
                            onFocus={(e) =>
                              e.currentTarget.parentElement?.scrollIntoView({
                                block: "nearest",
                              })
                            }
                          />
                          {v}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mono-picker-actions">
                <Popover.Close
                  className="mono-picker-clear mono-press mono-ghost mono-fade"
                  onClick={() => setTime(undefined)}
                >
                  Clear
                </Popover.Close>
                <Popover.Close
                  render={<Button size="sm" />}
                  onClick={() => setTime(draft)}
                >
                  Done
                </Popover.Close>
              </div>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    </>
  );
}
