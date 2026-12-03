"use client";

import "@/theme/globals.css";
import { Typography } from "@/ui/primitives/typography";

// Replaces the root layout when it fails, so it renders its own document.
export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="en">
      <body className="flex min-h-svh flex-col items-center justify-center gap-4 p-6 text-center antialiased">
        <title>Something went wrong</title>
        <Typography variant="headline-md" as="h1">
          Something went wrong
        </Typography>
        <Typography tone="muted">
          The app couldn't load. Please try again.
        </Typography>
        <button
          type="button"
          onClick={() => retry()}
          className="rounded-lg bg-primary px-4 py-2 text-label-lg text-primary-foreground"
        >
          Try again
        </button>
      </body>
    </html>
  );
}
