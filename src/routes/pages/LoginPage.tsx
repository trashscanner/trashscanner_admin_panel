import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { fetchMe, login, logout } from "@/lib/auth/session";

const schema = z.object({
  login: z.string().min(3, "Minimum 3 characters"),
  password: z.string().min(8, "Minimum 8 characters"),
});

type LoginForm = z.infer<typeof schema>;

export function LoginPage() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(schema),
  });

  const onSubmit = handleSubmit(async (data) => {
    setError(null);
    try {
      await login(data);
      const user = await fetchMe();
      if (user.role !== "admin") {
        await logout();
        setError("Not enough permissions for the admin panel");
        return;
      }
      navigate("/");
    } catch {
      setError("Invalid login or password");
    }
  });

  return (
    <div className="app-shell">
      <header className="app-shell__header">
        <div className="header-left">
          <div className="brand">TrashScanner Admin</div>
        </div>
      </header>
      <main className="app-shell__content login-layout">
        <div className="surface fade-in login-card">
          <h1 className="card-title">Admin sign in</h1>
          <p className="muted" style={{ marginTop: 0 }}>
            Use your admin login to manage platform users.
          </p>
          <form className="grid" onSubmit={onSubmit}>
            <div className="field">
              <label htmlFor="login">Login</label>
              <input
                id="login"
                placeholder="admin"
                autoComplete="username"
                {...register("login")}
                aria-invalid={errors.login ? "true" : undefined}
              />
              {errors.login ? (
                <span className="field__error">{errors.login.message}</span>
              ) : null}
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="********"
                autoComplete="current-password"
                {...register("password")}
                aria-invalid={errors.password ? "true" : undefined}
              />
              {errors.password ? (
                <span className="field__error">{errors.password.message}</span>
              ) : null}
            </div>
            {error ? <div className="alert alert--danger">{error}</div> : null}
            <button className="btn" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
