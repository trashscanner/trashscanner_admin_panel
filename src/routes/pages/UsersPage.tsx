import { useMemo, useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { api } from "@/lib/api/sdk";
import type { AdminUserListResponse, AdminUserResponse } from "@/lib/api/types";
import "@/routes/pages/UsersPage.css";

const PAGE_SIZE = 12;

function formatDate(value?: string) {
  if (!value) return "N/A";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";
  if (date.getFullYear() <= 1) return "Never";
  return date.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function UsersPage() {
  const [page, setPage] = useState(0);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["admin-users", page],
    queryFn: () =>
      api.v1AdminUsersList(
        { limit: PAGE_SIZE, offset: page * PAGE_SIZE },
        { credentials: "include" },
      ).then((response) => response.data as AdminUserListResponse),
    placeholderData: keepPreviousData,
  });

  const users = useMemo(() => data?.users ?? [], [data?.users]);
  const total = data?.total_count ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const summary = useMemo(() => {
    const admins = users.filter((user) => user.role === "admin").length;
    const active = users.filter((user) => !user.deleted).length;
    return { admins, active };
  }, [users]);

  return (
    <div className="grid">
      <section className="surface fade-in users-table">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h1 className="card-title">Users</h1>
            <p className="muted" style={{ marginTop: 0 }}>
              Manage accounts, activity, and user status.
            </p>
          </div>
          <Link className="btn" to="/users/create">
            + Create user
          </Link>
        </div>
        <div className="grid grid--two">
          <div className="surface surface--tight">
            <div className="muted">Total users</div>
            <div style={{ fontSize: "1.8rem", fontWeight: 600 }}>{total}</div>
          </div>
          <div className="surface surface--tight">
            <div className="muted">Active / admins</div>
            <div style={{ fontSize: "1.8rem", fontWeight: 600 }}>
              {summary.active} / {summary.admins}
            </div>
          </div>
        </div>
      </section>

      <section className="surface fade-in">
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
          <strong>User list</strong>
          <span className="muted">
            Page {page + 1} of {totalPages}
          </span>
        </div>
        {isLoading && <div className="muted">Loading list...</div>}
        {isError && <div className="badge badge--muted">Failed to load data</div>}
        {!isLoading && !isError && users.length > 0 && (
          <table className="table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Status</th>
                <th>Rating</th>
                <th>Last login</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user: AdminUserResponse) => (
                <tr key={user.id}>
                  <td>
                    <Link
                      to={`/users/${user.id}`}
                      style={{ display: "flex", flexDirection: "column" }}
                    >
                      <strong>{user.name || user.login}</strong>
                      <span className="muted" style={{ fontSize: "0.8rem" }}>
                        {user.login}
                      </span>
                    </Link>
                  </td>
                  <td>
                    <span className="badge">{user.role ?? "N/A"}</span>
                  </td>
                  <td>
                    <span className="badge badge--muted">
                      {user.stat?.status ?? "N/A"}
                    </span>
                  </td>
                  <td>{user.stat?.rating ?? "N/A"}</td>
                  <td>{formatDate(user.last_login_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {!isLoading && !isError && users.length === 0 && (
          <div className="muted">No users found</div>
        )}
        <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
          <button
            className="btn btn--ghost"
            disabled={page === 0}
            onClick={() => setPage((prev) => Math.max(0, prev - 1))}
          >
            Back
          </button>
          <button
            className="btn"
            disabled={page + 1 >= totalPages}
            onClick={() => setPage((prev) => Math.min(totalPages - 1, prev + 1))}
          >
            Next
          </button>
        </div>
      </section>
    </div>
  );
}
