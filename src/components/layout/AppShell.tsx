import type { ReactNode } from "react";
import BottomNav from "./BottomNav";
import Header from "./Header";

type AppShellProps = {
  children?: ReactNode;
};

export default function AppShell({ children }: AppShellProps) {
  return (
    <div className="app-layout">
      <Header />
      <main className="app-content">{children}</main>
      <BottomNav />
    </div>
  );
}
