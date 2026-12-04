import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import axe from "axe-core";
import App from "../App";
import { productConfig } from "../data/siteConfig";

describe("PisoPulse website", () => {
  it("renders the product overview and primary navigation", () => {
    render(<App />);

    expect(screen.getByRole("heading", { level: 1, name: /run your pisonet smarter/i })).toBeInTheDocument();
    const navigation = screen.getByRole("navigation", { name: "Primary navigation" });
    expect(within(navigation).getByRole("link", { name: "Home" })).toHaveAttribute("href", "#home");
    expect(within(navigation).getByRole("link", { name: "Downloads" })).toHaveAttribute("href", "#downloads");
  });

  it("opens and closes the mobile navigation accessibly", () => {
    render(<App />);
    const button = screen.getByRole("button", { name: "Open navigation" });
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(within(screen.getByRole("navigation", { name: "Primary navigation" })).getByRole("link", { name: "Documentation" }));
    expect(button).toHaveAttribute("aria-expanded", "false");
  });

  it("keeps internal anchor links attached to real page sections", () => {
    const { container } = render(<App />);
    const ids = new Set(Array.from(container.querySelectorAll<HTMLElement>("[id]"), (element) => element.id));
    const internalLinks = container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]');

    expect(internalLinks.length).toBeGreaterThan(10);
    internalLinks.forEach((link) => expect(ids.has(decodeURIComponent(link.hash.slice(1)))).toBe(true));
  });

  it("shows pending prices rather than invented amounts or workstation promises", () => {
    render(<App />);

    expect(productConfig.pricing.status).toBe("Pricing Coming Soon");
    expect(screen.getByText("Pricing Coming Soon")).toBeInTheDocument();
    expect(screen.getByText(/workstation limit to be confirmed/i)).toBeInTheDocument();
    expect(screen.queryByText(/\$\s?\d|₱\s?\d/)).not.toBeInTheDocument();
  });

  it("provides accessible expandable FAQs and screenshot placeholders", () => {
    render(<App />);

    const faq = screen.getByRole("region", { name: /frequently asked questions/i });
    const question = within(faq).getByText("Does PisoPulse include VIP membership or rewards?");
    expect(question.closest("details")).not.toHaveAttribute("open");
    fireEvent.click(question.closest("summary")!);
    expect(question.closest("details")).toHaveAttribute("open");
    expect(screen.getAllByText("ACTUAL SCREENSHOT PENDING")).toHaveLength(7);
  });

  it("keeps contact channels unconfigured instead of inventing contact details", () => {
    render(<App />);
    expect(screen.getByText("No email, social account, or issue tracker is configured yet.")).toBeInTheDocument();
    expect(document.querySelectorAll('a[href^="mailto:"]')).toHaveLength(0);
  });

  it("passes core axe accessibility checks", async () => {
    const { container } = render(<App />);
    const results = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
