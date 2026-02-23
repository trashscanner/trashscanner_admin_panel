import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="surface fade-in">
      <h1 className="card-title">Page not found</h1>
      <p className="muted" style={{ marginTop: 0 }}>
        Head back to the user list.
      </p>
      <Link className="btn" to="/">
        Go home
      </Link>
    </div>
  );
}
