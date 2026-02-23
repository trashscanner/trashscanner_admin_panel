import { useEffect, useState } from "react";
import type { UserResponse } from "@/lib/api/types";
import { fetchMe } from "@/lib/auth/session";

export type SessionStatus = "loading" | "authenticated" | "unauthenticated";

export type Session = {
  status: SessionStatus;
  user: UserResponse | null;
};

export function useSession() {
  const [session, setSession] = useState<Session>({
    status: "loading",
    user: null,
  });

  useEffect(() => {
    let alive = true;
    fetchMe()
      .then((user) => {
        if (!alive) return;
        if (user.role !== "admin") {
          setSession({ status: "unauthenticated", user: null });
          return;
        }
        setSession({ status: "authenticated", user });
      })
      .catch(() => {
        if (!alive) return;
        setSession({ status: "unauthenticated", user: null });
      });

    return () => {
      alive = false;
    };
  }, []);

  return session;
}
