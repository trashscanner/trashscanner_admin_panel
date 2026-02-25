import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="surface fade-in">
      <div className="empty-state">
        <div className="empty-state__icon">404</div>
        <p className="empty-state__title">Page not found</p>
        <p className="empty-state__description">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link className="btn btn--sm" to="/">
          Back to users
        </Link>
      </div>
    </div>
  );
}
