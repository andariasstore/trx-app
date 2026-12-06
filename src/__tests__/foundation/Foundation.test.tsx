import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "../../app/App";
import resetCss from "../../styles/reset.css?raw";
import tokensCss from "../../styles/tokens.css?raw";
import globalCss from "../../styles/global.css?raw";
import appShellCss from "../../styles/app-shell.css?raw";
import standaloneCss from "../../styles/standalone-layout.css?raw";

describe("V1.1.1–V1.1.5 foundation regression", () => {
  it("renders the React application entry component", () => {
    window.history.replaceState({}, "", "/");
    render(<App />);

    expect(screen.getByRole("heading", { name: "Home" })).toBeInTheDocument();
  });

  it("preserves global reset and design tokens", () => {
    expect(resetCss).toContain("box-sizing: border-box");
    expect(tokensCss).toContain("--app-max-width: 500px");
    expect(tokensCss).toContain("--touch-target-min: 44px");
  });

  it("preserves the 100% root height without root min-height", () => {
    expect(globalCss).toMatch(/html,\s*body,\s*#root\s*\{[^}]*height:\s*100%/s);

    const rootRule = globalCss.match(/#root\s*\{([^}]*)\}/s)?.[1] ?? "";
    expect(rootRule).toContain("max-width:");
    expect(rootRule).not.toContain("min-height");
    expect(globalCss).toMatch(/\.app-content\s*\{[^}]*flex:\s*1[^}]*overflow-y:\s*auto/s);
  });

  it("preserves AppShell and StandaloneLayout stylesheet contracts", () => {
    expect(appShellCss).toContain(".app-header");
    expect(appShellCss).toContain(".app-bottom-nav");
    expect(standaloneCss).toContain(".standalone-header");
    expect(standaloneCss).toContain(".standalone-content");
    expect(standaloneCss).toContain(".standalone-bottom-action");
  });
});
