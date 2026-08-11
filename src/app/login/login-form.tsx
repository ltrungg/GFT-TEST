"use client";

import { useActionState } from "react";
import { loginAction, type LoginActionState } from "@/lib/auth/actions";

const initialState: LoginActionState = {};

export function LoginForm({ nextPath }: { nextPath?: string }) {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <form className="auth-form" action={formAction}>
      <input type="hidden" name="next" value={nextPath ?? "/dashboard"} />
      <label>
        Email
        <input name="email" type="email" autoComplete="email" placeholder="customer@fitlance.local" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="current-password" placeholder="Your password" required />
      </label>
      {state.error && <p className="form-error" role="alert">{state.error}</p>}
      <button className="button button-primary button-submit" type="submit" disabled={pending}>
        {pending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
