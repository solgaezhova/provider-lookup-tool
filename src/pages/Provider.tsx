import { Link, useParams } from "react-router-dom";
import { Breadcrumbs } from "../components/Layout";
import { Building, Calendar, Check, Mail, Phone, Pin, User, XCircle } from "../components/Icons";
import { coveringFor, fullName, practiceByCoid, providerByNpi } from "../data/data";
import NotFound from "./NotFound";
import { demoAction, useToast } from "../toast";

export default function Provider() {
  const { npi = "" } = useParams();
  const notify = useToast();
  const p = providerByNpi(npi);
  const practice = p && practiceByCoid(p.practice);
  if (!p || !practice) return <NotFound />;
  const m = practice.metrics;
  const yn = (b: boolean) => (b ? "Yes" : "No");

  const info: [string, string][] = [
    ["Gender", p.gender], ["NPI", p.npi], ["Language(s) spoken", p.languages.join(", ")], ["Minimum patient age", p.minAge],
    ["Specialties", p.specialty], ["Maximum patient age", p.maxAge], ["Category", p.category], ["Hospital affiliation", p.hospital],
    ["Site IDs", p.siteIds.join(", ")], ["Covering providers", coveringFor(p).join("; ") || "—"],
  ];

  return (
    <div className="page">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: practice.name, to: `/practice/${practice.coid}` }, { label: fullName(p) }]} />

      <section className="card head-card">
        <div className="head-row">
          <span className="avatar lg"><User size={36} /></span>
          <div className="head-main">
            <h1>{fullName(p)} <span className="cred">{p.credential}</span></h1>
            <div className="badges">
              <span className={`badge ${p.accepting ? "ok" : "no"}`}>{p.accepting ? <Check size={14} /> : <XCircle size={14} />} {p.accepting ? "Accepting New Patients" : "Not Accepting New Patients"}</span>
              {p.active && <span className="badge info">Active</span>}
            </div>
            <div className="badges"><span className="chip">{p.specialty}</span><span className="chip">{p.category}</span></div>
            <div className="actions">
              <a className="btn primary" href={`tel:${practice.phone}`}><Phone size={16} /> Contact Provider</a>
              <button className="btn" onClick={() => notify(demoAction("Scheduling"))}><Calendar size={16} /> Schedule Appointment</button>
              <button className="btn" onClick={() => notify(demoAction("Messaging"))}><Mail size={16} /> Send Message</button>
            </div>
          </div>
        </div>
      </section>

      <div className="prov-grid">
        <div className="col">
          <section className="card">
            <h2 className="card-title">Professional Information</h2>
            <dl className="kv-grid two">
              {info.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
            </dl>
          </section>
          <section className="card">
            <h2 className="card-title">Practice Affiliation</h2>
            <div className="affil">
              <span className="avatar sm"><Building size={18} /></span>
              <div className="affil-main">
                <h3>{practice.name}</h3>
                <p className="muted"><Phone size={14} /> {practice.phone} <span className="dot">•</span> <Pin size={14} /> Region {practice.region}</p>
                <span className="chip">{practice.specialty}</span>
              </div>
              <Link className="btn sm" to={`/practice/${practice.coid}`}>View Practice</Link>
            </div>
          </section>
        </div>

        <div className="col">
          <section className="card">
            <h2 className="card-title">Quick Actions</h2>
            <div className="qa">
              <button className="btn block" onClick={() => notify(demoAction("Availability"))}><Calendar size={16} /> View Availability</button>
              <a className="btn block" href={`tel:${practice.phone}`}><Phone size={16} /> Call Office</a>
              <button className="btn block" onClick={() => notify(demoAction("Email"))}><Mail size={16} /> Email Provider</button>
              <button className="btn block" onClick={() => notify(demoAction("Directions"))}><Pin size={16} /> Get Directions</button>
            </div>
          </section>
          <section className="card">
            <h2 className="card-title">Patient Acceptance</h2>
            <div className={`accept ${p.accepting ? "ok" : "no"}`}>
              {p.accepting ? <Check size={18} /> : <XCircle size={18} />}
              <div>
                <strong>{p.accepting ? "Accepting New Patients" : "Not Accepting New Patients"}</strong>
                <p className="muted">{p.accepting ? "This provider is currently accepting new patient appointments." : "This provider is not currently accepting new patient appointments."}</p>
              </div>
            </div>
          </section>
          <section className="card">
            <h2 className="card-title">Practice Policies</h2>
            <dl className="policy">
              <div><dt>Late Policy</dt><dd>{m.lateMinutes} Minutes</dd></div>
              <div><dt>Same Day</dt><dd>{yn(m.sameDay)}</dd></div>
              <div><dt>Walk-ins</dt><dd>{yn(m.walkIns)}</dd></div>
              <div><dt>Self Pay</dt><dd>{yn(m.selfPay)}</dd></div>
            </dl>
          </section>
        </div>
      </div>
    </div>
  );
}
