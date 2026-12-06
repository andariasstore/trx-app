import type { ReactNode } from "react";

type HeaderStandaloneProps = {
  title: string;
  backHref?: string;
  action?: ReactNode;
};

export default function HeaderStandalone({
  title,
  backHref = "#",
  action,
}: HeaderStandaloneProps) {
  return (
    <header className="standalone-header">
      <a
        className="standalone-header__back"
        href={backHref}
        aria-label="Go back"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </a>
      <h1 className="standalone-header__title">{title}</h1>
      <div className="standalone-header__action">{action}</div>
    </header>
  );
}
