"use client";

import { useActionState } from "react";
import { loginAction, type LoginActionState } from "@/lib/auth/actions";
import { PendingSubmitButton } from "@/components/pending-submit-button";

const initialState: LoginActionState = {};

export function LoginForm({ nextPath }: { nextPath?: string }) {
  const [state, formAction] = useActionState(loginAction, initialState);

  return (
    <form className="auth-form" action={formAction}>
      <input type="hidden" name="next" value={nextPath ?? "/dashboard"} />
      <label>
        Email
        <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="current-password" placeholder="Your password" required />
      </label>
      {state.error && <p className="form-error" role="alert">{state.error}</p>}
      <PendingSubmitButton
        className="button button-primary button-submit"
        idleLabel="Sign in"
        pendingLabel="Signing in..."
      />
    </form>
  );
}
