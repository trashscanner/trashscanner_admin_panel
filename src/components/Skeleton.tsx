export function Skeleton({
  width,
  height = 16,
  radius = 8,
  style,
}: {
  width?: number | string;
  height?: number | string;
  radius?: number;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className="skeleton"
      style={{
        width: width ?? "100%",
        height,
        borderRadius: radius,
        ...style,
      }}
    />
  );
}

export function SkeletonRows({ rows = 5, gap = 12 }: { rows?: number; gap?: number }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap }}>
      {Array.from({ length: rows }, (_, i) => (
        <Skeleton key={i} height={18} width={i === rows - 1 ? "60%" : "100%"} />
      ))}
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="surface surface--tight fade-in">
      <Skeleton height={24} width="40%" style={{ marginBottom: 12 }} />
      <Skeleton height={14} width="70%" style={{ marginBottom: 8 }} />
      <Skeleton height={14} width="55%" />
    </div>
  );
}

export function SkeletonTableRows({ cols = 5, rows = 6 }: { cols?: number; rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }, (_, r) => (
        <tr key={r}>
          {Array.from({ length: cols }, (_, c) => (
            <td key={c}>
              <Skeleton height={14} width={c === 0 ? "80%" : "60%"} />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}
