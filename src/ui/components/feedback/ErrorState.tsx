import { Button } from "@/ui/primitives/button";
import { Typography } from "@/ui/primitives/typography";

interface ErrorStateProps {
  title: string;
  description?: string;
  onRetry?: () => void;
}

export function ErrorState({ title, description, onRetry }: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-2 rounded-lg border border-destructive/30 p-8 text-center"
    >
      <Typography variant="title-md">{title}</Typography>
      {description && <Typography tone="muted">{description}</Typography>}
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
