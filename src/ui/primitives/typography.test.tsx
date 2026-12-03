import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Typography } from "./typography";

describe("Typography", () => {
  it("renders a paragraph in body-md by default", () => {
    render(<Typography>Hello</Typography>);
    const text = screen.getByText("Hello");
    expect(text.tagName).toBe("P");
    expect(text).toHaveClass("text-body-md", "text-foreground");
  });

  it("renders a headline as the heading tag it names", () => {
    render(
      <Typography variant="headline-md" as="h1">
        Orders
      </Typography>,
    );
    expect(
      screen.getByRole("heading", { level: 1, name: "Orders" }),
    ).toHaveClass("text-headline-md");
  });

  it("lets a class override the tone colour", () => {
    render(
      <Typography tone="muted" className="text-destructive">
        Failed
      </Typography>,
    );
    const text = screen.getByText("Failed");
    expect(text).toHaveClass("text-destructive");
    expect(text).not.toHaveClass("text-muted-foreground");
  });
});
