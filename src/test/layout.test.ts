import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { resolveBasePath } from "../lib/basePath";

describe("responsive and GitHub Pages configuration", () => {
  it("normalizes root and repository base paths", () => {
    expect(resolveBasePath(undefined)).toBe("/");
    expect(resolveBasePath("/")).toBe("/");
    expect(resolveBasePath("pisopulse-website")).toBe("/pisopulse-website/");
    expect(resolveBasePath("//pisopulse-website//")).toBe("/pisopulse-website/");
  });

  it("defines tablet and mobile layout breakpoints and reduced motion", () => {
    const css = readFileSync("src/styles.css", "utf8");
    expect(css).toContain("@media (max-width: 780px)");
    expect(css).toContain("@media (max-width: 560px)");
    expect(css).toContain("@media (prefers-reduced-motion: reduce)");
  });
});
