import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import AppRouter from "../../app/router/AppRouter";

const routes = [
  ["/", "Home", "app-shell"],
  ["/catalog", "Catalog", "app-shell"],
  ["/profile", "Profile", "app-shell"],
  ["/livechat", "Livechat", "app-shell"],
  ["/product/sample-product", "Product Detail", "standalone"],
  ["/shopping-bag", "Shopping Bag", "standalone"],
  ["/checkout", "Checkout", "standalone"],
  ["/order-confirmed", "Order Confirmed", "standalone"],
  ["/my-orders", "My Orders", "standalone"],
  ["/sign-in", "Sign In", "standalone"],
  ["/splash", "Splash", "standalone"],
  ["/notifications", "Notifications", "standalone"],
  ["/customer-service", "Customer Service", "standalone"],
  ["/about-us", "About Us", "standalone"],
  ["/legal-policies", "Legal Policies", "standalone"],
] as const;

function renderAt(path: string) {
  window.history.replaceState({}, "", path);
  return render(<AppRouter />);
}

afterEach(() => {
  cleanup();
  window.history.replaceState({}, "", "/");
});

describe("AppRouter route coverage", () => {
  it.each(routes)("renders %s as %s", (path, title, layout) => {
    renderAt(path);

    expect(
      screen.getAllByRole("heading", { name: title }).length,
    ).toBeGreaterThan(0);

    if (layout === "app-shell") {
      expect(
        screen.getByRole("navigation", { name: "Main navigation" }),
      ).toBeInTheDocument();
    } else {
      expect(
        screen.queryByRole("navigation", { name: "Main navigation" }),
      ).not.toBeInTheDocument();
      expect(screen.getByRole("link", { name: "Go back" })).toHaveAttribute(
        "href",
        "/",
      );
    }
  });

  it("renders the not-found fallback for an unknown route", () => {
    renderAt("/this-route-does-not-exist");

    expect(
      screen.getAllByRole("heading", { name: "Page not found" }).length,
    ).toBeGreaterThan(0);
    expect(
      screen.queryByRole("navigation", { name: "Main navigation" }),
    ).not.toBeInTheDocument();
  });
});
