import { useState } from "react";
import { Link } from "react-router-dom";
import SearchBox from "../components/SearchBox";
import { Chevron, Clock, External, Help, History } from "../components/Icons";
import { ccHelpLinks, practiceByCoid } from "../data/data";
import { getRecent, timeAgo } from "../recent";
import { demoNotice, useToast } from "../toast";

export default function Home() {
  const [showAll, setShowAll] = useState(false);
  const notify = useToast();
  const allRecent = getRecent()
    .map((r) => ({ ...r, practice: practiceByCoid(r.coid) }))
    .filter((r) => r.practice);
  const recent = showAll ? allRecent : allRecent.slice(0, 6);

  return (
    <div className="page home">
      <section className="hero">
        <h1>Welcome to Practice Information Card</h1>
        <p className="lede">Access practice information, provider details, and facility data all in one place.</p>
        <div className="card search-card"><SearchBox variant="hero" /></div>
      </section>

      <section className="home-grid">
        <div className="card panel accent-blue">
          <div className="panel-head">
            <History size={18} className="tint-blue" />
            <h2>Recently Viewed</h2>
            {allRecent.length > 6 && (
              <button className="panel-link" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>{showAll ? "Show less" : "View all"}</button>
            )}
          </div>
          <p className="panel-sub">Your recent practice lookups</p>
          <ul className="rows" aria-label="Recently viewed practices">
            {recent.map((r) => (
              <li key={r.coid}>
                <Link to={`/practice/${r.coid}`} className="row">
                  <span className="row-icon"><Clock size={15} /></span>
                  <span className="row-title">{r.practice!.name}</span>
                  <span className="row-meta">{timeAgo(r.at)}</span>
                  <Chevron size={16} className="row-chev" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="card panel accent-orange">
          <div className="panel-head">
            <Help size={18} className="tint-orange" />
            <h2>CC Help</h2>
            <span className="demo-tag" title="These links open internal resources that aren’t part of this demo">Demo</span>
          </div>
          <p className="panel-sub">Call-center resources and tools</p>
          <ul className="rows">
            {ccHelpLinks.map((l) => (
              <li key={l}>
                <a href="#" className="row" onClick={(e) => { e.preventDefault(); notify(demoNotice(l)); }}>
                  <span className="row-title regular">{l}</span>
                  <External size={14} className="tint-orange" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
