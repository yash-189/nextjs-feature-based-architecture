"use client";

import { useTheme } from "next-themes";
import { Icon } from "@/ui/icons";
import { Button } from "@/ui/primitives/button";

// Both icons render and CSS picks one, so there's no hydration mismatch.
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Toggle theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Icon name="light" className="dark:hidden" />
      <Icon name="dark" className="hidden dark:block" />
    </Button>
  );
}
