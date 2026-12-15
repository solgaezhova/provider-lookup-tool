import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { practices, providers, practiceByCoid, fullName } from "../data/data";
import { Building, Search, User, X } from "./Icons";

type Filter = "all" | "clinic" | "provider" | "coid";
const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "clinic", label: "Clinic Only" },
  { id: "provider", label: "Provider Only" },
  { id: "coid", label: "COID Only" },
];

type Item =
  | { kind: "clinic"; key: string; title: string; coid: string; specialty: string; to: string }
  | { kind: "provider"; key: string; title: string; credential: string; specialty: string; practice: string; to: string };

function Highlight({ text, q }: { text: string; q: string }) {
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (!q || i < 0) return <>{text}</>;
  return (<>{text.slice(0, i)}<mark>{text.slice(i, i + q.length)}</mark>{text.slice(i + q.length)}</>);
}

export default function SearchBox({ variant = "hero", autoFocus = false }: { variant?: "hero" | "header"; autoFocus?: boolean }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const nav = useNavigate();
  const id = useId();
  const ready = q.trim().length >= 3;
  const [narrow, setNarrow] = useState(() => typeof window !== "undefined" && window.matchMedia("(max-width: 600px)").matches);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 600px)");
    const on = () => setNarrow(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const items = useMemo<Item[]>(() => {
    if (!ready) return [];
    const s = q.trim().toLowerCase();
    const clinics: Item[] = filter === "provider" ? [] : practices
      .filter((p) => (filter === "coid" ? p.coid.includes(s) : p.name.toLowerCase().includes(s) || p.coid.includes(s)))
      .map((p) => ({ kind: "clinic", key: `c${p.coid}`, title: p.name, coid: p.coid, specialty: p.specialty, to: `/practice/${p.coid}` }));
    const provs: Item[] = filter === "clinic" || filter === "coid" ? [] : providers
      .filter((p) => fullName(p).toLowerCase().includes(s) || `${p.first} ${p.last}`.toLowerCase().includes(s))
      .map((p) => ({ kind: "provider", key: `p${p.npi}`, title: fullName(p), credential: p.credential, specialty: p.specialty,
        practice: practiceByCoid(p.practice)?.name ?? "", to: `/provider/${p.npi}` }));
    return [...clinics.slice(0, 6), ...provs.slice(0, 6)];
  }, [q, filter, ready]);

  useEffect(() => setActive(0), [q, filter]);
  useEffect(() => {
    const onDoc = (e: MouseEvent) => { if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const go = (it: Item) => { setOpen(false); setQ(""); nav(it.to); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setActive((a) => Math.min(a + 1, items.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === "Enter" && items[active]) { e.preventDefault(); go(items[active]); }
    else if (e.key === "Escape") { setOpen(false); }
  };

  const clinics = items.filter((i) => i.kind === "clinic");
  const provs = items.filter((i) => i.kind === "provider");
  const showPanel = open && ready;
  const optId = (i: number) => `${id}-opt-${i}`;

  const renderItem = (it: Item) => {
    const idx = items.indexOf(it);
    return (
      <li key={it.key} id={optId(idx)} role="option" aria-selected={idx === active}
        className={`sb-item${idx === active ? " is-active" : ""}`}
        onMouseEnter={() => setActive(idx)} onMouseDown={(e) => { e.preventDefault(); go(it); }}>
        <span className="sb-icon">{it.kind === "clinic" ? <Building size={18} /> : <User size={18} />}</span>
        <span className="sb-text">
          <span className="sb-title"><Highlight text={it.title} q={q.trim()} />{it.kind === "provider" && <span className="sb-cred">, {it.credential}</span>}</span>
          <span className="sb-meta">
            {it.kind === "clinic"
              ? (<>COID: <Highlight text={it.coid} q={q.trim()} /> <span className="dot">•</span> <span className="chip chip-sm">{it.specialty}</span></>)
              : (<>{it.specialty} <span className="dot">•</span> {it.practice}</>)}
          </span>
        </span>
      </li>
    );
  };

  return (
    <div className={`sb sb-${variant}`} ref={wrap}>
      <div className={`sb-field${showPanel ? " is-open" : ""}`}>
        <Search size={variant === "hero" ? 20 : 16} className="sb-lead" />
        <input
          ref={input}
          autoFocus={autoFocus}
          value={q}
          onChange={(e) => { setQ(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKey}
          placeholder={variant === "hero" ? (narrow ? "Practice, provider or COID" : "Start typing practice name, provider name or COID...") : "Quick search..."}
          role="combobox"
          aria-expanded={showPanel}
          aria-controls={`${id}-list`}
          aria-activedescendant={showPanel && items[active] ? optId(active) : undefined}
          aria-autocomplete="list"
          aria-label="Search practices, providers or COID"
        />
        {q && (
          <button className="sb-clear" aria-label="Clear search" onClick={() => { setQ(""); input.current?.focus(); }}>
            <X size={16} />
          </button>
        )}
      </div>
      {variant === "hero" && <p className="sb-help">Type at least 3 characters</p>}

      <p className="sr-only" aria-live="polite">{showPanel ? `${clinics.length} clinics and ${provs.length} providers found` : ""}</p>
      {showPanel && (
        <div className="sb-panel">
          <div id={`${id}-list`} role="listbox" aria-label="Search results" className="sb-results">
            {items.length === 0 && <p className="sb-empty">No practices or providers match “{q.trim()}”.</p>}
            {clinics.length > 0 && (<><div className="sb-group" id={`${id}-gc`} role="presentation">Clinics</div><ul role="group" aria-labelledby={`${id}-gc`}>{clinics.map(renderItem)}</ul></>)}
            {provs.length > 0 && (<><div className="sb-group" id={`${id}-gp`} role="presentation">Providers</div><ul role="group" aria-labelledby={`${id}-gp`}>{provs.map(renderItem)}</ul></>)}
          </div>
          <div className="sb-filters" role="group" aria-label="Filter results">
            {FILTERS.map((f) => (
              <button key={f.id} className={`pill${filter === f.id ? " is-on" : ""}`} aria-pressed={filter === f.id}
                onMouseDown={(e) => e.preventDefault()} onClick={() => setFilter(f.id)}>{f.label}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
