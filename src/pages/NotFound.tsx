import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page narrow">
      <section className="card empty-state">
        <h1>Page not found</h1>
        <p className="muted">This practice or provider isn’t in the directory.</p>
        <Link className="btn primary" to="/">Back to search</Link>
      </section>
    </div>
  );
}
