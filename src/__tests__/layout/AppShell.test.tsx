import { screen } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import AppShell from "../../components/layout/AppShell";
import { renderWithRouter } from "../../test/utils/renderWithRouter";

describe("AppShell", () => {
  it("renders Header, main content area, and BottomNav", () => {
    renderWithRouter(<AppShell>AppShell child</AppShell>);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "Main navigation" }),
    ).toBeInTheDocument();
  });

  it("renders supplied children inside the main content area", () => {
    renderWithRouter(<AppShell><p>AppShell child</p></AppShell>);

    expect(screen.getByRole("main")).toHaveTextContent("AppShell child");
  });

  it("renders the nested route Outlet when children are not supplied", () => {
    renderWithRouter(
      <Routes>
        <Route path="/" element={<AppShell />}>
          <Route index element={<p>Outlet content</p>} />
        </Route>
      </Routes>,
    );

    expect(screen.getByRole("main")).toHaveTextContent("Outlet content");
  });
});
