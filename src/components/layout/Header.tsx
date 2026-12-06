import { Link } from "react-router-dom";

type HeaderActionProps = {
  label: string;
  to: string;
  children: React.ReactNode;
};

function HeaderAction({ label, to, children }: HeaderActionProps) {
  return (
    <Link className="app-header__action" to={to} aria-label={label}>
      {children}
    </Link>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M3 4h2l2.1 10.1a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 1.9-1.4L21 8H6" />
      <circle cx="9.5" cy="19" r="1.2" />
      <circle cx="17.5" cy="19" r="1.2" />
    </svg>
  );
}

function ProfileIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M4.8 20a7.2 7.2 0 0 1 14.4 0" />
    </svg>
  );
}

export default function Header() {
  return (
    <header className="app-header">
      <Link className="app-header__brand" to="/">
        My App
      </Link>

      <nav className="app-header__actions" aria-label="Account and shopping">
        <HeaderAction label="Cart" to="/shopping-bag">
          <CartIcon />
        </HeaderAction>
        <HeaderAction label="Profile" to="/profile">
          <ProfileIcon />
        </HeaderAction>
      </nav>
    </header>
  );
}
