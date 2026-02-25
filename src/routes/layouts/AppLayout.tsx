import { Link, Navigate, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useSession } from "@/lib/auth/useSession";
import { logout } from "@/lib/auth/session";
import { Skeleton } from "@/components/Skeleton";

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
          <div className="header-right">
            <Skeleton width={60} height={24} radius={12} />
            <Skeleton width={80} height={32} radius={16} />
          </div>
        </header>
        <main className="app-shell__content">
          <div className="surface fade-in">
            <Skeleton width="30%" height={28} style={{ marginBottom: 14 }} />
            <Skeleton width="50%" height={16} style={{ marginBottom: 20 }} />
            <div className="grid grid--two">
              <div className="surface surface--tight">
                <Skeleton width="50%" height={12} style={{ marginBottom: 10 }} />
                <Skeleton width="30%" height={28} />
              </div>
              <div className="surface surface--tight">
                <Skeleton width="50%" height={12} style={{ marginBottom: 10 }} />
                <Skeleton width="30%" height={28} />
              </div>
            </div>
          </div>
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
            <NavLink
              className={({ isActive }) =>
                `header-nav__link${isActive ? " header-nav__link--active" : ""}`
              }
              to="/"
              end
            >
              Users
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                `header-nav__link${isActive ? " header-nav__link--active" : ""}`
              }
              to="/users/create"
            >
              Create user
            </NavLink>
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
