import { Navigate, Outlet, useNavigate } from "react-router-dom";
import { useSession } from "@/lib/auth/useSession";
import { logout } from "@/lib/auth/session";

export function AppLayout() {
  const navigate = useNavigate();
  const session = useSession();

  if (session.status === "loading") {
    return (
      <div className="app-shell">
        <header className="app-shell__header">
          <div className="brand">TrashScanner Admin</div>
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
        <div className="brand">TrashScanner Admin</div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span className="badge">{session.user?.login}</span>
          <button className="btn btn--ghost" onClick={handleLogout}>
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
