import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("keeps a type-scale size next to a text colour", () => {
    expect(cn("text-title-md", "text-muted-foreground")).toBe(
      "text-title-md text-muted-foreground",
    );
  });

  it("lets a later type-scale size win", () => {
    expect(cn("text-body-md", "text-label-sm")).toBe("text-label-sm");
  });
});
