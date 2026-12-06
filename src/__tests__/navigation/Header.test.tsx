import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import AppRouter from "../../app/router/AppRouter";

function renderAt(path: string) {
  window.history.replaceState({}, "", path);
  return render(<AppRouter />);
}

afterEach(() => {
  cleanup();
  window.history.replaceState({}, "", "/");
});

describe("Header navigation", () => {
  it("exposes the Brand, Cart, and Profile destinations", () => {
    renderAt("/");

    expect(screen.getByRole("link", { name: "My App" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(screen.getByRole("link", { name: "Cart" })).toHaveAttribute(
      "href",
      "/shopping-bag",
    );
    expect(screen.getByRole("link", { name: "Profile" })).toHaveAttribute(
      "href",
      "/profile",
    );
  });

  it("navigates to Cart when its link is activated", async () => {
    const user = userEvent.setup();
    renderAt("/");

    await user.click(screen.getByRole("link", { name: "Cart" }));

    expect(
      screen.getAllByRole("heading", { name: "Shopping Bag" }).length,
    ).toBeGreaterThan(0);
  });

  it("navigates to Profile when its link is activated", async () => {
    const user = userEvent.setup();
    renderAt("/");

    await user.click(screen.getByRole("link", { name: "Profile" }));

    expect(screen.getByRole("heading", { name: "Profile" })).toBeInTheDocument();
  });
});
