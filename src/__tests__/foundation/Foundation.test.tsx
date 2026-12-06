/// <reference types="node" />

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "../../app/App";

function readSource(path: string) {
  return readFileSync(resolve(process.cwd(), path), "utf8");
}

const resetCss = readSource("src/styles/reset.css");
const tokensCss = readSource("src/styles/tokens.css");
const globalCss = readSource("src/styles/global.css");
const appShellCss = readSource("src/styles/app-shell.css");
const standaloneCss = readSource("src/styles/standalone-layout.css");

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

    const rootRules = [...globalCss.matchAll(/#root\s*\{([^}]*)\}/g)];
    const rootRule = rootRules[rootRules.length - 1]?.[1] ?? "";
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
