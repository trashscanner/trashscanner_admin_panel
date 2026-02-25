import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import type { AdminUserDetailResponse, PredictionResponse } from "@/lib/api/types";
import { ModelsPredictionStatus } from "@/lib/api/types";
import { api } from "@/lib/api/sdk";
import { getScanImageUrl } from "@/lib/api/storage";
import { Skeleton, SkeletonCard } from "@/components/Skeleton";
import "./UserDetailsPage.css";

const PREDICTIONS_PAGE_SIZE = 6;

function formatDateTime(value?: string) {
  if (!value) return "N/A";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";
  // Go zero time: "0001-01-01T00:00:00Z"
  if (date.getFullYear() <= 1) return "Never";
  return date.toLocaleString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function statusBadgeClass(status?: string): string {
  switch (status) {
    case ModelsPredictionStatus.PredictionCompletedStatus:
      return "badge badge--success";
    case ModelsPredictionStatus.PredictionProcessingStatus:
      return "badge badge--warning";
    case ModelsPredictionStatus.PredictionFailedStatus:
      return "badge badge--danger";
    default:
      return "badge badge--muted";
  }
}

function formatPercent(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

function PredictionCard({ prediction }: { prediction: PredictionResponse }) {
  const imageUrl = getScanImageUrl(prediction.scan_key);
  const [imgError, setImgError] = useState(false);

  const resultEntries = prediction.result
    ? Object.entries(prediction.result).sort(([, a], [, b]) => b - a)
    : [];

  return (
    <div className="scan-card surface surface--tight fade-in">
      <div className="scan-card__image-wrap">
        {imageUrl && !imgError ? (
          <img
            className="scan-card__image"
            src={imageUrl}
            alt="Scan"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="scan-card__image-placeholder">No image</div>
        )}
      </div>

      <div className="scan-card__body">
        <div className="scan-card__header">
          <span className={statusBadgeClass(prediction.status)}>
            {prediction.status ?? "unknown"}
          </span>
          <span className="muted" style={{ fontSize: "0.85rem" }}>
            {formatDateTime(prediction.created_at)}
          </span>
        </div>

        {prediction.status === ModelsPredictionStatus.PredictionCompletedStatus &&
          resultEntries.length > 0 && (
            <div className="scan-card__results">
              {resultEntries.map(([type, score]) => (
                <div key={type} className="result-row">
                  <span className="result-row__label">{type}</span>
                  <div className="result-row__bar-track">
                    <div
                      className="result-row__bar-fill"
                      style={{ width: `${Math.min(score * 100, 100)}%` }}
                    />
                  </div>
                  <span className="result-row__value">{formatPercent(score)}</span>
                </div>
              ))}
            </div>
          )}

        {prediction.status === ModelsPredictionStatus.PredictionFailedStatus &&
          prediction.error && (
            <div className="scan-card__error">
              <span className="muted">Error:</span> {prediction.error}
            </div>
          )}

        {prediction.status === ModelsPredictionStatus.PredictionProcessingStatus && (
          <div className="muted" style={{ marginTop: 8, fontSize: "0.9rem" }}>
            Processing...
          </div>
        )}
      </div>
    </div>
  );
}

function TrashByTypes({ data }: { data?: Record<string, number> }) {
  if (!data || Object.keys(data).length === 0) return null;
  const entries = Object.entries(data).sort(([, a], [, b]) => b - a);
  return (
    <div className="trash-types">
      {entries.map(([type, count]) => (
        <span key={type} className="badge badge--muted trash-type-badge">
          {type}: {count}
        </span>
      ))}
    </div>
  );
}

export function UserDetailsPage() {
  const { userId } = useParams();
  const [predPage, setPredPage] = useState(0);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["admin-user-detail", userId, predPage],
    queryFn: () =>
      api
        .v1AdminUsersDetail(
          {
            userId: userId!,
            limit: PREDICTIONS_PAGE_SIZE,
            offset: predPage * PREDICTIONS_PAGE_SIZE,
          },
          { credentials: "include" },
        )
        .then((response) => response.data as AdminUserDetailResponse),
    enabled: Boolean(userId),
  });

  if (!userId || isLoading) {
    return (
      <div className="grid">
        <div>
          <Link className="btn btn--ghost" to="/">
            &larr; Back to users
          </Link>
        </div>
        <section className="surface fade-in">
          <div className="user-profile-header">
            <Skeleton width={64} height={64} radius={32} />
            <div className="user-profile-info">
              <Skeleton width="40%" height={24} style={{ marginBottom: 8 }} />
              <Skeleton width="25%" height={14} />
            </div>
          </div>
          <div className="grid grid--two" style={{ marginTop: 20 }}>
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="surface surface--tight">
                <Skeleton width="50%" height={12} style={{ marginBottom: 10 }} />
                <Skeleton width="30%" height={22} />
              </div>
            ))}
          </div>
        </section>
        <section className="surface fade-in">
          <Skeleton width="15%" height={20} style={{ marginBottom: 16 }} />
          <div className="scan-grid">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        </section>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="grid">
        <div>
          <Link className="btn btn--ghost" to="/">
            &larr; Back to users
          </Link>
        </div>
        <div className="surface fade-in">
          <div className="empty-state">
            <div className="empty-state__icon">!</div>
            <p className="empty-state__title">User not found</p>
            <p className="empty-state__description">
              This user may have been deleted or the link is incorrect.
            </p>
            <Link className="btn btn--sm" to="/">
              Back to users
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const predictions: PredictionResponse[] = data.predictions ?? [];
  const totalScans = data.stat?.files_scanned ?? 0;
  const totalPredPages = Math.max(1, Math.ceil(totalScans / PREDICTIONS_PAGE_SIZE));

  return (
    <div className="grid">
      {/* Back link */}
      <div>
        <Link className="btn btn--ghost" to="/">
          &larr; Back to users
        </Link>
      </div>

      {/* Profile section */}
      <section className="surface fade-in">
        <div className="user-profile-header">
          {data.avatar ? (
            <img
              className="user-avatar"
              src={data.avatar}
              alt={data.name || data.login || "Avatar"}
            />
          ) : (
            <div className="user-avatar user-avatar--placeholder">
              {(data.name || data.login || "?").charAt(0).toUpperCase()}
            </div>
          )}
          <div className="user-profile-info">
            <h1 className="card-title" style={{ marginBottom: 4 }}>
              {data.name || data.login}
            </h1>
            <p className="muted" style={{ margin: 0 }}>
              {data.login}
            </p>
          </div>
          <div className="user-profile-badges">
            <span className="badge">{data.role ?? "N/A"}</span>
            <span className="badge badge--muted">{data.stat?.status ?? "N/A"}</span>
            {data.deleted && <span className="badge badge--danger">deleted</span>}
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid--two" style={{ marginTop: 20 }}>
          <div className="surface surface--tight">
            <div className="muted">Rating</div>
            <div style={{ fontSize: "1.6rem", fontWeight: 600 }}>{data.stat?.rating ?? "N/A"}</div>
          </div>
          <div className="surface surface--tight">
            <div className="muted">Scans</div>
            <div style={{ fontSize: "1.6rem", fontWeight: 600 }}>
              {data.stat?.files_scanned ?? "N/A"}
            </div>
          </div>
          <div className="surface surface--tight">
            <div className="muted">Total weight</div>
            <div style={{ fontSize: "1.6rem", fontWeight: 600 }}>
              {data.stat?.total_weight != null ? `${data.stat.total_weight.toFixed(1)} kg` : "N/A"}
            </div>
          </div>
          <div className="surface surface--tight">
            <div className="muted">Last login</div>
            <div>{formatDateTime(data.last_login_at)}</div>
          </div>
          <div className="surface surface--tight">
            <div className="muted">Last scan</div>
            <div>{formatDateTime(data.stat?.last_scanned_at)}</div>
          </div>
          <div className="surface surface--tight">
            <div className="muted">Registered</div>
            <div>{formatDateTime(data.created_at)}</div>
          </div>
        </div>

        {/* Trash by types */}
        {data.stat?.trash_by_types && Object.keys(data.stat.trash_by_types).length > 0 && (
          <div style={{ marginTop: 20 }}>
            <div className="muted" style={{ marginBottom: 8 }}>
              Trash by types
            </div>
            <TrashByTypes data={data.stat.trash_by_types} />
          </div>
        )}
      </section>

      {/* Predictions section */}
      <section className="surface fade-in">
        <h2 className="card-title" style={{ fontSize: "1.3rem" }}>
          Scans
        </h2>

        {predictions.length === 0 && predPage === 0 ? (
          <div className="surface surface--tight" style={{ marginTop: 12 }}>
            <div className="muted">No scans yet</div>
          </div>
        ) : (
          <>
            <div className="scan-grid">
              {predictions.map((p) => (
                <PredictionCard key={p.id} prediction={p} />
              ))}
            </div>

            {/* Pagination */}
            {totalScans > PREDICTIONS_PAGE_SIZE && (
              <div className="pagination" style={{ marginTop: 18 }}>
                <button
                  className="btn btn--ghost"
                  disabled={predPage === 0}
                  onClick={() => setPredPage((p) => Math.max(0, p - 1))}
                >
                  Back
                </button>
                <span className="muted">
                  Page {predPage + 1} of {totalPredPages}
                </span>
                <button
                  className="btn btn--ghost"
                  disabled={predPage >= totalPredPages - 1}
                  onClick={() => setPredPage((p) => p + 1)}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
