import type { ReactNode } from "react";
import { Typography } from "@/ui/primitives/typography";

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed p-8 text-center">
      <Typography variant="title-md">{title}</Typography>
      {description && <Typography tone="muted">{description}</Typography>}
      {action}
    </div>
  );
}
