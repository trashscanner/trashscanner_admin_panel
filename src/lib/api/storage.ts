const storageBaseUrl = (import.meta.env.VITE_STORAGE_BASE_URL ?? "").replace(/\/$/, "");

export function getScanImageUrl(scanKey: string | undefined): string | null {
  if (!scanKey || !storageBaseUrl) return null;
  return `${storageBaseUrl}/${scanKey}`;
}
