import { cleanup, render, screen, within } from "@testing-library/react";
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

describe("BottomNav", () => {
  it.each([
    ["/", "Home"],
    ["/catalog", "Catalog"],
    ["/livechat", "Livechat"],
  ])("marks %s navigation as active", (path, label) => {
    renderAt(path);

    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(within(nav).getByRole("link", { name: label })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("navigates between Home, Catalog, and Livechat", async () => {
    const user = userEvent.setup();
    renderAt("/");

    const nav = screen.getByRole("navigation", { name: "Main navigation" });

    await user.click(within(nav).getByRole("link", { name: "Catalog" }));
    expect(screen.getByRole("heading", { name: "Catalog" })).toBeInTheDocument();
    expect(
      within(nav).getByRole("link", { name: "Catalog" }),
    ).toHaveAttribute("aria-current", "page");

    await user.click(within(nav).getByRole("link", { name: "Livechat" }));
    expect(screen.getByRole("heading", { name: "Livechat" })).toBeInTheDocument();
    expect(
      within(nav).getByRole("link", { name: "Livechat" }),
    ).toHaveAttribute("aria-current", "page");

    await user.click(within(nav).getByRole("link", { name: "Home" }));
    expect(screen.getByRole("heading", { name: "Home" })).toBeInTheDocument();
  });
});
