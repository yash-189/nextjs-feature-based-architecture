import Link from "next/link";
import { Routes } from "@/lib/routes";
import { buttonVariants } from "@/ui/primitives/button";
import { Typography } from "@/ui/primitives/typography";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-md flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
      <Typography variant="label-lg" tone="muted">
        404
      </Typography>
      <Typography variant="headline-md" as="h1">
        Page not found
      </Typography>
      <Typography tone="muted">
        The page you're looking for doesn't exist or has moved.
      </Typography>
      <Link href={Routes.home} className={buttonVariants()}>
        Go home
      </Link>
    </main>
  );
}
