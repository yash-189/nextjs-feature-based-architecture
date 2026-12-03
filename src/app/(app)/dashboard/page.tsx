import type { Metadata } from "next";
import { Typography } from "@/ui/primitives/typography";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <Typography variant="headline-md" as="h1">
      Dashboard
    </Typography>
  );
}
