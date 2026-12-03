import {
  Add,
  ArrowDown2,
  ArrowLeft,
  ArrowLeft2,
  ArrowRight2,
  ArrowUp2,
  CloseCircle,
  Danger,
  Edit2,
  type Icon as IconsaxIcon,
  InfoCircle,
  Moon,
  Refresh2,
  SearchNormal1,
  Sun1,
  TickCircle,
  Trash,
  Warning2,
} from "iconsax-reactjs";
import { cn } from "@/lib/utils";

// The only file that imports an icon library. Names say what the icon means
// here, not what it draws, so swapping a glyph or the whole set is one edit.
const ICONS = {
  add: Add,
  back: ArrowLeft,
  previous: ArrowLeft2,
  next: ArrowRight2,
  expand: ArrowDown2,
  collapse: ArrowUp2,
  check: TickCircle,
  close: CloseCircle,
  edit: Edit2,
  delete: Trash,
  search: SearchNormal1,
  light: Sun1,
  dark: Moon,
  success: TickCircle,
  info: InfoCircle,
  warning: Warning2,
  error: Danger,
  loading: Refresh2,
} satisfies Record<string, IconsaxIcon>;

export type IconName = keyof typeof ICONS;

const SIZES = { sm: 16, md: 20, lg: 24 } as const;
const VARIANTS = { line: "Linear", duotone: "Bulk", filled: "Bold" } as const;

interface IconProps {
  name: IconName;
  size?: keyof typeof SIZES;
  variant?: keyof typeof VARIANTS;
  className?: string;
}

// Decorative: the surrounding control or text carries the meaning, so a
// button with only an icon needs its own aria-label.
export function Icon({
  name,
  size = "sm",
  variant = "line",
  className,
}: IconProps) {
  const Glyph = ICONS[name];
  return (
    <Glyph
      aria-hidden
      size={SIZES[size]}
      variant={VARIANTS[variant]}
      color="currentColor"
      className={cn("shrink-0", className)}
    />
  );
}
