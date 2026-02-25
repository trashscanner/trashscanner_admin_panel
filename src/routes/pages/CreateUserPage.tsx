import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api/sdk";
import { toast } from "@/lib/toast";
import type { DtoCreateAdminRequest } from "@/lib/api/generated/data-contracts";
import "./CreateUserPage.css";

const schema = z.object({
  login: z
    .string()
    .min(3, "Minimum 3 characters")
    .max(50, "Maximum 50 characters"),
  name: z
    .string()
    .min(2, "Minimum 2 characters")
    .max(100, "Maximum 100 characters"),
  password: z
    .string()
    .min(8, "Minimum 8 characters")
    .max(64, "Maximum 64 characters"),
  role: z.enum(["admin", "user"], {
    required_error: "Select a role",
  }),
});

type CreateUserForm = z.infer<typeof schema>;

export function CreateUserPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<CreateUserForm>({
    resolver: zodResolver(schema),
    defaultValues: { role: "user" },
  });

  const mutation = useMutation({
    mutationFn: (data: DtoCreateAdminRequest) =>
      api.v1AdminUsersCreate(data, { credentials: "include" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
      toast.success("User created successfully");
      navigate("/");
    },
    onError: (err: unknown) => {
      const message = extractErrorMessage(err);
      if (message.toLowerCase().includes("conflict") || message.toLowerCase().includes("already")) {
        setError("login", { message: "This login is already taken" });
      } else {
        toast.error(message);
      }
    },
  });

  const onSubmit = handleSubmit((data) => {
    mutation.mutate({
      login: data.login,
      name: data.name,
      password: data.password,
      role: data.role as DtoCreateAdminRequest["role"],
    });
  });

  return (
    <div className="grid">
      <div>
        <Link className="btn btn--ghost" to="/">
          &larr; Back to users
        </Link>
      </div>

      <section className="surface fade-in create-user-card">
        <h1 className="card-title">Create user</h1>
        <p className="muted" style={{ marginTop: 0 }}>
          Add a new user to the platform with a specific role.
        </p>

        <form className="grid" onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="cu-login">Login</label>
            <input
              id="cu-login"
              placeholder="john_doe"
              autoComplete="off"
              {...register("login")}
              aria-invalid={errors.login ? "true" : undefined}
            />
            {errors.login ? (
              <span className="field__error">{errors.login.message}</span>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="cu-name">Name</label>
            <input
              id="cu-name"
              placeholder="John Doe"
              autoComplete="off"
              {...register("name")}
              aria-invalid={errors.name ? "true" : undefined}
            />
            {errors.name ? (
              <span className="field__error">{errors.name.message}</span>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="cu-password">Password</label>
            <div className="field__password-wrap">
              <input
                id="cu-password"
                type={showPassword ? "text" : "password"}
                placeholder="min. 8 characters"
                autoComplete="new-password"
                {...register("password")}
                aria-invalid={errors.password ? "true" : undefined}
              />
              <button
                type="button"
                className="field__password-toggle"
                onClick={() => setShowPassword((v) => !v)}
                tabIndex={-1}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {errors.password ? (
              <span className="field__error">{errors.password.message}</span>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="cu-role">Role</label>
            <select
              id="cu-role"
              {...register("role")}
              aria-invalid={errors.role ? "true" : undefined}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
            {errors.role ? (
              <span className="field__error">{errors.role.message}</span>
            ) : null}
          </div>

          <div className="create-user-actions">
            <button
              className="btn"
              type="submit"
              disabled={mutation.isPending}
            >
              {mutation.isPending ? "Creating..." : "Create user"}
            </button>
            <Link className="btn btn--ghost" to="/">
              Cancel
            </Link>
          </div>
        </form>
      </section>
    </div>
  );
}

function extractErrorMessage(err: unknown): string {
  if (err && typeof err === "object" && "error" in err) {
    const inner = (err as { error: unknown }).error;
    if (inner && typeof inner === "object") {
      if ("message" in inner && typeof (inner as { message: unknown }).message === "string") {
        return (inner as { message: string }).message;
      }
    }
  }
  if (err instanceof Error) return err.message;
  return "Failed to create user";
}
