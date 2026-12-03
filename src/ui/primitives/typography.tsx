import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import { cn } from "@/lib/utils";

// One component over the type scale in theme/globals.css. Display and
// headline variants must name their h1–h4 tag so the page outline stays
// deliberate; titles may be a heading or plain text; the rest can't be.

const typographyVariants = cva("", {
  variants: {
    variant: {
      "display-md": "text-balance text-display-md",
      "headline-md": "text-balance text-headline-md",
      "headline-sm": "text-balance text-headline-sm",
      "title-md": "text-title-md",
      "title-sm": "text-title-sm",
      "body-lg": "text-body-lg",
      "body-md": "text-body-md",
      "body-sm": "text-body-sm",
      "label-lg": "text-label-lg",
      "label-sm": "text-label-sm",
    },
    tone: {
      default: "text-foreground",
      muted: "text-muted-foreground",
      danger: "text-destructive",
      // Takes the colour of a coloured parent.
      inherit: "text-inherit",
    },
  },
  defaultVariants: { variant: "body-md", tone: "default" },
});

type Variant = NonNullable<VariantProps<typeof typographyVariants>["variant"]>;
type Tone = VariantProps<typeof typographyVariants>["tone"];

type HeadingTag = "h1" | "h2" | "h3" | "h4";
type TextTag = "p" | "span" | "div";

type HeadingVariant = {
  variant: Extract<Variant, `display-${string}` | `headline-${string}`>;
  as: HeadingTag;
};
type TitleVariant = {
  variant: Extract<Variant, `title-${string}`>;
  as?: HeadingTag | TextTag;
};
type TextVariant = {
  variant?: Exclude<
    Variant,
    `display-${string}` | `headline-${string}` | `title-${string}`
  >;
  as?: TextTag;
};

type TypographyProps = Omit<React.HTMLAttributes<HTMLElement>, "color"> & {
  tone?: Tone;
} & (HeadingVariant | TitleVariant | TextVariant);

function Typography({
  variant,
  as,
  tone,
  className,
  ...props
}: TypographyProps) {
  const Tag = as ?? "p";
  return (
    <Tag
      data-slot="typography"
      className={cn(typographyVariants({ variant, tone }), className)}
      {...props}
    />
  );
}

export { Typography, typographyVariants };
