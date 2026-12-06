import type { ReactNode } from "react";
import { Outlet } from "react-router-dom";
import BottomNav from "./BottomNav";
import Header from "./Header";

type AppShellProps = {
  children?: ReactNode;
};

export default function AppShell({ children }: AppShellProps) {
  return (
    <div className="app-layout">
      <Header />
      <main className="app-content">{children ?? <Outlet />}</main>
      <BottomNav />
    </div>
  );
}
