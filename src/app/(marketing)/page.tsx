import Link from "next/link";
import { Routes } from "@/lib/routes";
import { site } from "@/lib/site";
import { buttonVariants } from "@/ui/primitives/button";
import { Typography } from "@/ui/primitives/typography";

export default function HomePage() {
  return (
    <main className="mx-auto flex max-w-2xl flex-1 flex-col justify-center gap-6 px-6 py-24">
      <Typography variant="display-md" as="h1">
        {site.name}
      </Typography>
      <Typography variant="body-lg" tone="muted">
        {site.description}
      </Typography>
      <div>
        <Link href={Routes.dashboard} className={buttonVariants()}>
          Open the app
        </Link>
      </div>
    </main>
  );
}
