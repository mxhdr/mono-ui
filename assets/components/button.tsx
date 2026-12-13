import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { SyncIcon } from "@primer/octicons-react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "relative inline-flex max-w-full min-w-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-normal text-center rounded-full text-[13px] font-medium leading-5 mono-press [&_svg]:block [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground focus-visible:outline-primary-foreground shadow-[inset_0_0_0_1px_rgb(128_128_128/0.25)] mono-enabled:hover:bg-(--primary-hover)",
        secondary: "glass mono-fade text-foreground mono-enabled:hover:bg-(--glass-hover)",
        outline: "mono-outline text-foreground",
        ghost: "mono-fade text-muted-foreground mono-enabled:hover:bg-(--glass-hover) mono-enabled:hover:text-foreground",
        destructive: "glass mono-fade text-destructive mono-enabled:hover:bg-destructive/10",
        link: "min-h-0! p-0! text-foreground underline underline-offset-4",
      },
      size: {
        default: "min-h-9 px-4 py-1 pointer-coarse:min-h-11",
        sm: "min-h-8 px-3 py-1 pointer-coarse:min-h-11",
        lg: "min-h-10 px-5 py-1 pointer-coarse:min-h-11",
        icon: "size-9 pointer-coarse:size-11",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

type ButtonProps = Omit<ButtonPrimitive.Props, "className"> &
  VariantProps<typeof buttonVariants> & { className?: string; loading?: boolean };

/** For navigation, put buttonVariants() on a <Link> instead of rendering a link through Button. */
export function Button({ className, variant, size, loading = false, disabled, children, ...props }: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled || loading}
      focusableWhenDisabled={loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <span className="absolute mono-pending" aria-hidden="true"><SyncIcon size={16} className="motion-safe:animate-spin" /></span>}
      <span className={cn("mono-cluster mono-wrap", loading && "mono-pending-label")}>{children}</span>
    </ButtonPrimitive>
  );
}
