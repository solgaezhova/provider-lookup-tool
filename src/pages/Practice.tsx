import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Breadcrumbs } from "../components/Layout";
import { Alert, Building, Check, External, Phone, Pin, Search, User, XCircle } from "../components/Icons";
import { practiceByCoid, providersOf, fullName } from "../data/data";
import { addRecent } from "../recent";
import NotFound from "./NotFound";

type Tab = "providers" | "sites" | "details";
type Acc = "all" | "yes" | "no";
const TABS: [Tab, string][] = [["providers", "Providers"], ["sites", "Sites"], ["details", "Practice Details"]];
const yn = (b: boolean) => (b ? "Yes" : "No");

export default function Practice() {
  const { coid = "" } = useParams();
  const practice = practiceByCoid(coid);
  const [tab, setTab] = useState<Tab>("providers");
  const [q, setQ] = useState("");
  const [acc, setAcc] = useState<Acc>("all");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => { if (practice) addRecent(practice.coid); setTab("providers"); setQ(""); setAcc("all"); }, [coid]); // eslint-disable-line

  const all = practice ? providersOf(practice.coid) : [];
  const list = useMemo(() => all.filter((p) => {
    const s = q.trim().toLowerCase();
    const hit = !s || [fullName(p), p.specialty, p.category, p.credential].some((v) => v.toLowerCase().includes(s));
    return hit && (acc === "all" || (acc === "yes" ? p.accepting : !p.accepting));
  }), [all, q, acc]);

  if (!practice) return <NotFound />;
  const m = practice.metrics;
  const nAcc = all.filter((p) => p.accepting).length;

  const metrics: [string, string][] = [
    ["COID", practice.coid], ["ECW Region", m.ecwRegion], ["Late Policy", `${m.lateMinutes} Minutes`], ["Same Day", yn(m.sameDay)],
    ["Wait List", yn(m.waitList)], ["Accepts Self Pay", yn(m.selfPay)], ["Walk-ins", yn(m.walkIns)], ["Providers", String(all.length)],
  ];

  return (
    <div className="page">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: practice.name }]} />

      <section className="card head-card">
        <div className="head-row">
          <span className="avatar"><Building size={28} /></span>
          <div className="head-main">
            <div className="title-line">
              <h1>{practice.name}</h1>
              <a className="ext-link" href={practice.website} target="_blank" rel="noreferrer"><External size={16} /> Visit Website<span className="sr-only"> (opens in a new tab)</span></a>
            </div>
            <div className="meta-line">
              <span className="chip">{practice.specialty}</span>
              <span className="meta"><Pin size={15} /> Region {practice.region}</span>
              <a className="meta" href={`tel:${practice.phone}`}><Phone size={15} /> {practice.phone}</a>
            </div>
            <div className="key-facts">
              <div className="fact"><Pin size={16} className="tint-blue" /><div><div className="fact-label">Address</div>{practice.address[0]}<br />{practice.address[1]}</div></div>
              <div className="fact"><span className="tint-blue"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span><div><div className="fact-label">Office hours</div>{practice.hours}</div></div>
            </div>
            <dl className="metrics">
              {metrics.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
            </dl>
          </div>
        </div>
        {practice.notice && (
          <div className="notice" role="note">
            <Alert size={18} />
            <div>
              <strong>Important Notice</strong>
              <p>{practice.notice.text}</p>
              <p className="notice-contact">Contact: {practice.notice.contact}</p>
            </div>
          </div>
        )}
      </section>

      <div className="tabs" role="tablist" aria-label="Practice sections">
        {TABS.map(([id, label], i) => (
          <button key={id} id={`tab-${id}`} ref={(el) => { tabRefs.current[i] = el; }} role="tab" aria-selected={tab === id} aria-controls={`panel-${id}`}
            tabIndex={tab === id ? 0 : -1} className={`tab${tab === id ? " is-on" : ""}`} onClick={() => setTab(id)}
            onKeyDown={(e) => {
              const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
              if (!d) return;
              e.preventDefault();
              const n = (i + d + TABS.length) % TABS.length;
              setTab(TABS[n][0]); tabRefs.current[n]?.focus();
            }}>
            {label === "Providers" ? `Providers (${all.length})` : label === "Sites" ? `Sites (${practice.sites.length})` : label}
          </button>
        ))}
      </div>

      {tab === "providers" && (
        <section className="card" role="tabpanel" id="panel-providers" aria-labelledby="tab-providers">
          <h2 className="sr-only">Providers</h2>
          <div className="toolbar">
            <label className="input-icon">
              <Search size={16} />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search providers by name, specialty, or credentials..." aria-label="Search providers" />
            </label>
            <div className="seg" role="group" aria-label="Filter by patient acceptance">
              <button className={`status ok${acc === "yes" ? " is-on" : ""}`} aria-pressed={acc === "yes"} onClick={() => setAcc(acc === "yes" ? "all" : "yes")}><Check size={14} /> {nAcc} Accepting</button>
              <button className={`status no${acc === "no" ? " is-on" : ""}`} aria-pressed={acc === "no"} onClick={() => setAcc(acc === "no" ? "all" : "no")}><XCircle size={14} /> {all.length - nAcc} Not Accepting</button>
            </div>
          </div>
          <ul className="prov-list" aria-label={`${list.length} providers`}>
            {list.map((p) => (
              <li key={p.npi} className="prov">
                <span className="avatar sm"><User size={18} /></span>
                <div className="prov-main">
                  <div className="prov-top">
                    <h3>{fullName(p)} <span className="cred">{p.credential}</span></h3>
                    <span className={`badge ${p.accepting ? "ok" : "no"}`}>
                      {p.accepting ? <Check size={14} /> : <XCircle size={14} />} {p.accepting ? "Accepting Patients" : "Not Accepting"}
                    </span>
                  </div>
                  <p className="muted">NPI: {p.npi}</p>
                  <p className="kv-inline"><span>Specialty:</span> {p.specialty} <span className="dot">•</span> <span>Category:</span> {p.category}</p>
                  <Link className="btn primary sm" to={`/provider/${p.npi}`}>View Details</Link>
                </div>
              </li>
            ))}
            {list.length === 0 && <li className="empty">No providers match these filters.</li>}
          </ul>
        </section>
      )}

      {tab === "sites" && (
        <section className="card" role="tabpanel" id="panel-sites" aria-labelledby="tab-sites">
          <h2 className="sr-only">Sites</h2>
          <ul className="site-list">
            {practice.sites.map((s) => (
              <li key={s.id}>
                <h3>{s.name}</h3>
                <p><Pin size={14} /> {s.address}</p>
                <p><Phone size={14} /> {s.phone} <span className="dot">•</span> {s.hours}</p>
                <p className="muted">Site ID: {s.id}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {tab === "details" && (
        <section className="card" role="tabpanel" id="panel-details" aria-labelledby="tab-details">
          <h2 className="sr-only">Practice details</h2>
          <dl className="kv-grid">
            <div><dt>Practice manager</dt><dd>{practice.manager}</dd></div>
            <div><dt>Phone</dt><dd>{practice.phone}</dd></div>
            <div><dt>Fax</dt><dd>{practice.fax}</dd></div>
            <div><dt>EHR site</dt><dd>{practice.ehrSite}</dd></div>
            <div><dt>Website</dt><dd><a href={practice.website} target="_blank" rel="noreferrer">{practice.website.replace("https://", "")}</a></dd></div>
            <div><dt>Insurance accepted</dt><dd>{practice.insurance.join(", ")}</dd></div>
          </dl>
        </section>
      )}
    </div>
  );
}
