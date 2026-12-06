import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import BottomAction from "../../components/layout/BottomAction";
import HeaderStandalone from "../../components/layout/HeaderStandalone";
import StandaloneLayout from "../../components/layout/StandaloneLayout";
import { renderWithRouter } from "../../test/utils/renderWithRouter";

describe("StandaloneLayout", () => {
  it("renders the standalone header and content", () => {
    renderWithRouter(
      <StandaloneLayout header={<HeaderStandalone title="Checkout" />}>
        <p>Standalone page content</p>
      </StandaloneLayout>,
    );

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Checkout" })).toBeInTheDocument();
    expect(screen.getByRole("main")).toHaveTextContent("Standalone page content");
  });

  it("renders BottomAction when supplied", () => {
    renderWithRouter(
      <StandaloneLayout
        header={<HeaderStandalone title="Checkout" />}
        bottomAction={<BottomAction><button>Continue</button></BottomAction>}
      >
        <p>Checkout content</p>
      </StandaloneLayout>,
    );

    expect(screen.getByRole("contentinfo")).toHaveTextContent("Continue");
  });

  it("does not render BottomAction when omitted", () => {
    renderWithRouter(
      <StandaloneLayout header={<HeaderStandalone title="Details" />}>
        <p>Details content</p>
      </StandaloneLayout>,
    );

    expect(screen.queryByRole("contentinfo")).not.toBeInTheDocument();
  });

  it("does not include the AppShell BottomNav", () => {
    renderWithRouter(
      <StandaloneLayout header={<HeaderStandalone title="Details" />}>
        <p>Details content</p>
      </StandaloneLayout>,
    );

    expect(
      screen.queryByRole("navigation", { name: "Main navigation" }),
    ).not.toBeInTheDocument();
  });
});
