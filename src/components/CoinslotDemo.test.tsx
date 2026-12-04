import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { CoinslotDemo } from "./CoinslotDemo";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("coinslot demo simulation", () => {
  it("starts with all three workstations available", () => {
    render(<CoinslotDemo />);

    expect(screen.getAllByText("Available")).toHaveLength(3);
    expect(screen.getByRole("button", { name: "Reset demo" })).toBeEnabled();
  });

  it("allows one reservation and explains a competing reservation", () => {
    render(<CoinslotDemo />);

    fireEvent.click(screen.getByRole("button", { name: "Insert coin on PC1" }));
    expect(screen.getByText("Coinslot reserved")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Insert coin on PC2" }));
    expect(screen.getByRole("dialog")).toHaveAttribute("aria-modal", "true");
    expect(screen.getByRole("heading", { name: "Coinslot is being used by PC1." })).toBeInTheDocument();
  });

  it("releases a reservation manually", () => {
    render(<CoinslotDemo />);
    fireEvent.click(screen.getByRole("button", { name: "Insert coin on PC2" }));
    fireEvent.click(screen.getByRole("button", { name: "Release coinslot" }));
    expect(screen.getAllByText("Available")).toHaveLength(3);
  });

  it("closes the reservation modal with its close button and Escape", () => {
    render(<CoinslotDemo />);
    fireEvent.click(screen.getByRole("button", { name: "Insert coin on PC1" }));
    fireEvent.click(screen.getByRole("button", { name: "Insert coin on PC3" }));

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Insert coin on PC2" }));
    fireEvent.click(screen.getByRole("button", { name: "Close dialog" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("releases a stale reservation after the simulated PC shutdown delay", () => {
    vi.useFakeTimers();
    render(<CoinslotDemo />);

    fireEvent.click(screen.getByRole("button", { name: "Insert coin on PC1" }));
    fireEvent.click(screen.getByRole("button", { name: "Simulate PC Shutdown" }));
    expect(screen.getByText(/server detected a stale reservation/i)).toBeInTheDocument();
    expect(screen.getByText("Offline")).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(1800));

    expect(screen.getByText("Stale reservation cleared. The coinslot is available again.")).toBeInTheDocument();
    expect(screen.getAllByText("Available")).toHaveLength(3);
  });

  it("resets the simulation and cancels a pending recovery", () => {
    vi.useFakeTimers();
    render(<CoinslotDemo />);

    fireEvent.click(screen.getByRole("button", { name: "Insert coin on PC1" }));
    fireEvent.click(screen.getByRole("button", { name: "Simulate PC Shutdown" }));
    fireEvent.click(screen.getByRole("button", { name: "Reset demo" }));
    act(() => vi.advanceTimersByTime(2500));

    expect(screen.getByText("Demo reset. All workstations are available.")).toBeInTheDocument();
    expect(screen.getAllByText("Available")).toHaveLength(3);
  });
});
