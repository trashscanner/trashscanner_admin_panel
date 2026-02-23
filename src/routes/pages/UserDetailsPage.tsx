import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import type { AdminUserListResponse, AdminUserResponse } from "@/lib/api/types";
import { api } from "@/lib/api/sdk";

function formatDateTime(value?: string) {
  if (!value) return "N/A";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";
  return date.toLocaleString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function UserDetailsPage() {
  const { userId } = useParams();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["admin-users", "details", userId],
    queryFn: () =>
      api
        .v1AdminUsersList({ limit: 200, offset: 0 }, { credentials: "include" })
        .then((response) => response.data as AdminUserListResponse),
    enabled: Boolean(userId),
  });

  const user = useMemo<AdminUserResponse | undefined>(() => {
    return data?.users?.find((u) => u.id === userId);
  }, [data, userId]);

  if (!userId || isLoading) {
    return <div className="surface fade-in">Loading profile...</div>;
  }

  if (isError || !user) {
    return (
      <div className="surface fade-in">
        <div className="muted">User not found</div>
        <div style={{ marginTop: 16 }}>
          <Link className="btn btn--ghost" to="/">
            Back to users
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid">
      <section className="surface fade-in">
        <div style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
          <div>
            <h1 className="card-title">{user.name || user.login}</h1>
            <p className="muted" style={{ marginTop: 0 }}>
              {user.login}
            </p>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <span className="badge">{user.role ?? "N/A"}</span>
            <span className="badge badge--muted">{user.stat?.status ?? "N/A"}</span>
          </div>
        </div>
        <div className="grid grid--two" style={{ marginTop: 16 }}>
          <div className="surface surface--tight">
            <div className="muted">Rating</div>
            <div style={{ fontSize: "1.6rem", fontWeight: 600 }}>
              {user.stat?.rating ?? "N/A"}
            </div>
          </div>
          <div className="surface surface--tight">
            <div className="muted">Scans</div>
            <div style={{ fontSize: "1.6rem", fontWeight: 600 }}>
              {user.stat?.files_scanned ?? "N/A"}
            </div>
          </div>
          <div className="surface surface--tight">
            <div className="muted">Last login</div>
            <div>{formatDateTime(user.last_login_at)}</div>
          </div>
          <div className="surface surface--tight">
            <div className="muted">Last scan</div>
            <div>{formatDateTime(user.stat?.last_scanned_at)}</div>
          </div>
        </div>
      </section>

      <section className="surface fade-in">
        <h2 className="card-title" style={{ fontSize: "1.3rem" }}>
          Predictions
        </h2>
        <p className="muted" style={{ marginTop: 0 }}>
          The predictions endpoint is not available yet. We will connect real data once it
          lands.
        </p>
        <div className="surface surface--tight" style={{ marginTop: 12 }}>
          <div className="muted">No data</div>
        </div>
      </section>
    </div>
  );
}
