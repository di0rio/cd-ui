import { cva } from "class-variance-authority";
import { cartoon, cartoonPress } from "@/registry/cd/ui/cartoon";

export const buttonVariants = cva(
  [
    "relative inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-(--radius-button) border font-medium outline-none",
    // Click feedback: sinks 2% (the `key` variant drops 2px) fast, all on the instant duration.
    "transition-[color,background-color,border-color,box-shadow,transform,translate,scale] duration-(--cd-duration-instant) ease-out motion-safe:active:scale-[0.98]",
    "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "data-disabled:pointer-events-none data-disabled:opacity-50 data-loading:opacity-100",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        default: "border-transparent bg-foreground text-background hover:bg-foreground/85",
        brand: "border-transparent bg-brand text-brand-contrast hover:bg-brand/85",
        outline: "border-border bg-background hover:bg-accent",
        ghost: "border-transparent hover:bg-accent",
        link: "border-transparent text-brand-foreground underline-offset-4 hover:underline motion-safe:active:scale-100",
        destructive: "border-transparent bg-destructive text-white hover:bg-destructive/85",
        // Keycap, like Kbd: the bottom edge is a shadow (layout stays put) that disappears when pressed.
        key: "border-input bg-background font-mono shadow-[0_2px_0_0_var(--input)] hover:bg-accent motion-safe:active:translate-y-[2px] motion-safe:active:scale-100 motion-safe:active:shadow-none",
        // Sticker: thick ink outline, hard shadow it sinks into on press, a little squash and a springy release (tokens in cartoon.ts).
        // Filled with card, not brand: the brand is the ink, so an ink fill would melt into its own outline and shadow.
        cartoon: `${cartoon} ${cartoonPress} bg-card font-bold text-foreground hover:bg-accent`,
      },
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-9 px-3.5 text-sm",
        lg: "h-10 px-4 text-base",
        icon: "size-9",
        "icon-sm": "size-8",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
);
