import { Link, Navigate, Outlet, useNavigate } from "react-router-dom";
import { useSession } from "@/lib/auth/useSession";
import { logout } from "@/lib/auth/session";

export function AppLayout() {
  const navigate = useNavigate();
  const session = useSession();

  if (session.status === "loading") {
    return (
      <div className="app-shell">
        <header className="app-shell__header">
          <div className="header-left">
            <div className="brand">TrashScanner Admin</div>
          </div>
        </header>
        <main className="app-shell__content">
          <div className="surface fade-in">Loading session...</div>
        </main>
      </div>
    );
  }

  if (session.status === "unauthenticated") {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="app-shell">
      <header className="app-shell__header">
        <div className="header-left">
          <Link to="/" className="brand">
            TrashScanner Admin
          </Link>
          <nav className="header-nav">
            <Link className="header-nav__link" to="/">
              Users
            </Link>
            <Link className="header-nav__link" to="/users/create">
              Create user
            </Link>
          </nav>
        </div>
        <div className="header-right">
          <span className="badge">{session.user?.login}</span>
          <button className="btn btn--ghost btn--sm" onClick={handleLogout}>
            Sign out
          </button>
        </div>
      </header>
      <main className="app-shell__content">
        <Outlet />
      </main>
    </div>
  );
}
