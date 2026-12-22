"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import type { AuthActionState } from "@/lib/auth";

const initialState: AuthActionState = { error: null, message: null };

type AuthFormProps = {
  action: (state: AuthActionState, formData: FormData) => Promise<AuthActionState>;
  submitLabel: string;
};

export function AuthForm({ action, submitLabel }: AuthFormProps) {
  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="mt-8 space-y-4">
      <label className="block text-sm">
        <span className="mb-1.5 block text-muted-foreground">E-mail</span>
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          className="h-10 w-full border border-border bg-card px-3 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block text-muted-foreground">Hasło</span>
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          required
          minLength={8}
          className="h-10 w-full border border-border bg-card px-3 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </label>
      {state.error ? <p className="text-sm text-destructive">{state.error}</p> : null}
      {state.message ? <p className="text-sm text-muted-foreground">{state.message}</p> : null}
      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "Chwila…" : submitLabel}
      </Button>
    </form>
  );
}
