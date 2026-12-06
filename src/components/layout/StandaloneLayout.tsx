import type { ReactNode } from "react";

type StandaloneLayoutProps = {
  children: ReactNode;
  header?: ReactNode;
  bottomAction?: ReactNode;
};

export default function StandaloneLayout({
  children,
  header,
  bottomAction,
}: StandaloneLayoutProps) {
  return (
    <div className="standalone-layout">
      {header}
      <main className="standalone-content">{children}</main>
      {bottomAction}
    </div>
  );
}
