import { useMemo, useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { api } from "@/lib/api/sdk";
import type { AdminUserListResponse, AdminUserResponse } from "@/lib/api/types";
import { SkeletonTableRows } from "@/components/Skeleton";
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
        <div className="users-header">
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
        <div className="grid grid--three">
          <div className="surface surface--tight">
            <div className="muted">Total users</div>
            <div className="stat-value">{total}</div>
          </div>
          <div className="surface surface--tight">
            <div className="muted">Active</div>
            <div className="stat-value">{summary.active}</div>
          </div>
          <div className="surface surface--tight">
            <div className="muted">Admins</div>
            <div className="stat-value">{summary.admins}</div>
          </div>
        </div>
      </section>

      <section className="surface fade-in">
        <div className="users-list-header">
          <strong>User list</strong>
          <span className="muted">
            Page {page + 1} of {totalPages}
          </span>
        </div>

        {isError ? (
          <div className="alert alert--danger">Failed to load user data. Please try again.</div>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Scans</th>
                  <th>Rating</th>
                  <th>Last login</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <SkeletonTableRows cols={6} rows={6} />
                ) : users.length > 0 ? (
                  users.map((user: AdminUserResponse) => (
                    <tr key={user.id} className={user.deleted ? "table-row--deleted" : undefined}>
                      <td>
                        <Link
                          to={`/users/${user.id}`}
                          className="user-cell"
                        >
                          <strong>{user.name || user.login}</strong>
                          <span className="muted user-cell__login">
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
                      <td>{user.stat?.files_scanned ?? 0}</td>
                      <td>{user.stat?.rating ?? 0}</td>
                      <td>{formatDate(user.last_login_at)}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6}>
                      <div className="empty-state">
                        <div className="empty-state__icon">?</div>
                        <p className="empty-state__title">No users yet</p>
                        <p className="empty-state__description">
                          Create your first user to get started.
                        </p>
                        <Link className="btn btn--sm" to="/users/create">
                          + Create user
                        </Link>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {total > PAGE_SIZE && (
          <div className="pagination" style={{ marginTop: 16 }}>
            <button
              className="btn btn--ghost btn--sm"
              disabled={page === 0}
              onClick={() => setPage((prev) => Math.max(0, prev - 1))}
            >
              Back
            </button>
            <span className="muted">
              Page {page + 1} of {totalPages}
            </span>
            <button
              className="btn btn--ghost btn--sm"
              disabled={page + 1 >= totalPages}
              onClick={() => setPage((prev) => Math.min(totalPages - 1, prev + 1))}
            >
              Next
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
