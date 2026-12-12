import { AlertIcon, CheckCircleIcon, XCircleIcon } from "@primer/octicons-react";
import { cn } from "@/lib/utils";

type Tone = "success" | "warning" | "danger";

const tones: Record<Tone, { icon: typeof CheckCircleIcon; className: string }> = {
  success: { icon: CheckCircleIcon, className: "text-success" },
  warning: { icon: AlertIcon, className: "text-warning" },
  danger: { icon: XCircleIcon, className: "text-destructive" },
};

/** The main place hue is allowed. Always icon + words, never color alone. */
export function Status({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  const { icon: Icon, className } = tones[tone];
  return (
    <span className={cn("inline-flex items-center gap-1.5 mono-wrap align-middle leading-5 text-[13px] font-medium", className)}>
      <Icon aria-hidden size={16} className="block shrink-0" />
      {children}
    </span>
  );
}
