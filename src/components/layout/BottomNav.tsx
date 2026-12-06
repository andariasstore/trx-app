type NavigationItem = {
  label: string;
  href: string;
  icon: React.ReactNode;
  current?: boolean;
};

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />
    </svg>
  );
}

function CatalogIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="4" y="4" width="6" height="6" rx="1" />
      <rect x="14" y="4" width="6" height="6" rx="1" />
      <rect x="4" y="14" width="6" height="6" rx="1" />
      <rect x="14" y="14" width="6" height="6" rx="1" />
    </svg>
  );
}

function LiveChatIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.2-3.1A7.5 7.5 0 1 1 20 11.5Z" />
      <path d="M8.5 11.5h.01M12.5 11.5h.01M16.5 11.5h.01" />
    </svg>
  );
}

const navigationItems: NavigationItem[] = [
  { label: "Home", href: "#home", icon: <HomeIcon />, current: true },
  { label: "Catalog", href: "#catalog", icon: <CatalogIcon /> },
  { label: "Livechat", href: "#livechat", icon: <LiveChatIcon /> },
];

export default function BottomNav() {
  return (
    <nav className="app-bottom-nav" aria-label="Main navigation">
      {navigationItems.map((item) => (
        <a
          className={item.current ? "app-bottom-nav__item is-active" : "app-bottom-nav__item"}
          href={item.href}
          aria-current={item.current ? "page" : undefined}
          key={item.label}
        >
          {item.icon}
          <span>{item.label}</span>
        </a>
      ))}
    </nav>
  );
}
