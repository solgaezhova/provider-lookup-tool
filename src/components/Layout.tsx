import { Link, Outlet, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { Help, Home as HomeIcon, Menu, X } from "./Icons";
import SearchBox from "./SearchBox";
import { demoNotice, useToast } from "../toast";

export default function Layout() {
  const { pathname } = useLocation();
  const [menu, setMenu] = useState(false);
  const notify = useToast();
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => { window.scrollTo(0, 0); setMenu(false); }, [pathname]);
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenu(false); btn.current?.focus(); } };
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!panel.current?.contains(t) && !btn.current?.contains(t)) setMenu(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onDown); };
  }, [menu]);
  const close = () => { setMenu(false); btn.current?.focus(); };
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="topbar">
        <div className={`topbar-in${pathname !== "/" ? " has-search" : ""}`}>
          <Link to="/" className="brand" aria-label="Practice Information Card home">
            <span className="brand-mark" aria-hidden />
            <span className="brand-name">Practice Information Card</span>
          </Link>
          <nav className="topnav" aria-label="Help">
            <a href="#" onClick={(e) => { e.preventDefault(); notify(demoNotice("CC Help")); }}>CC Help</a>
            <a href="#" onClick={(e) => { e.preventDefault(); notify(demoNotice("Practice Help")); }}>Practice Help</a>
          </nav>
          {pathname !== "/" && <div className="topsearch"><SearchBox variant="header" /></div>}
          <button ref={btn} className="menu-btn" aria-expanded={menu} aria-controls="mobile-menu" aria-label={menu ? "Close menu" : "Open menu"} onClick={() => setMenu(!menu)}>
            {menu ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {menu && <div className="menu-backdrop" aria-hidden="true" />}
        {menu && (
          <div className="mobile-menu" id="mobile-menu" ref={panel}>
            <nav aria-label="Menu">
              <Link to="/" onClick={close}><HomeIcon size={18} /> Home</Link>
              <a href="#" onClick={(e) => { e.preventDefault(); close(); notify(demoNotice("CC Help")); }}><Help size={18} /> CC Help</a>
              <a href="#" onClick={(e) => { e.preventDefault(); close(); notify(demoNotice("Practice Help")); }}><Help size={18} /> Practice Help</a>
            </nav>
          </div>
        )}
      </header>
      <main id="main"><Outlet /></main>
      <footer className="foot">Concept redesign by Olya Ezhova · Demo data is fictional</footer>
    </>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((it, i) => (
          <li key={i}>
            {it.to ? <Link to={it.to}>{it.label}</Link> : <span aria-current="page">{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
