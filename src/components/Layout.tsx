import { Link, Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import SearchBox from "./SearchBox";

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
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
            <a href="#" onClick={(e) => e.preventDefault()}>CC Help</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Practice Help</a>
          </nav>
          {pathname !== "/" && <div className="topsearch"><SearchBox variant="header" /></div>}
        </div>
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
