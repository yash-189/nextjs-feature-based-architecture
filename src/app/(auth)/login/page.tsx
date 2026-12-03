import type { Metadata } from "next";
import { LoginForm } from "@/features/auth";
import { env } from "@/lib/env";
import { DEMO_CREDENTIALS } from "@/mocks/constants";
import { Typography } from "@/ui/primitives/typography";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6 px-6">
      <Typography variant="headline-md" as="h1">
        Sign in
      </Typography>
      {env.isMocking && (
        <Typography
          tone="muted"
          className="rounded-md border bg-muted px-3 py-2"
        >
          Demo account: <strong>{DEMO_CREDENTIALS.email}</strong> /{" "}
          <strong>{DEMO_CREDENTIALS.password}</strong>
        </Typography>
      )}
      <LoginForm />
    </main>
  );
}
