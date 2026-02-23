export function createAuthFetch(refreshUrl: string) {
  return async (input: RequestInfo | URL, init?: RequestInit) => {
    const response = await fetch(input, init);
    if (response.status !== 401) {
      return response;
    }

    const refreshed = await refreshToken(refreshUrl);
    if (!refreshed) {
      return response;
    }

    return fetch(input, init);
  };
}

async function refreshToken(refreshUrl: string) {
  try {
    const response = await fetch(refreshUrl, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
    });
    return response.ok;
  } catch {
    return false;
  }
}
