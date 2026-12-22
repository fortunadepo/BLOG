"use server";

import { redirect } from "next/navigation";

import { authCredentialsSchema, type AuthActionState } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

function readCredentials(formData: FormData) {
  return authCredentialsSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
}

export async function signInAction(
  _prev: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  if (!isSupabaseConfigured()) {
    return {
      error: "Konta nie są jeszcze podłączone. Brakuje konfiguracji Supabase.",
      message: null,
    };
  }

  const parsed = readCredentials(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Niepoprawne dane.", message: null };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error) {
    return { error: "Nie udało się zalogować. Sprawdź e-mail i hasło.", message: null };
  }

  redirect("/ulubione");
}

export async function signUpAction(
  _prev: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  if (!isSupabaseConfigured()) {
    return {
      error: "Konta nie są jeszcze podłączone. Brakuje konfiguracji Supabase.",
      message: null,
    };
  }

  const parsed = readCredentials(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Niepoprawne dane.", message: null };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp(parsed.data);

  if (error) {
    return { error: "Nie udało się założyć konta. Spróbuj innego adresu e-mail.", message: null };
  }

  if (!data.session) {
    return {
      error: null,
      message: "Konto utworzone. Jeśli włączone jest potwierdzenie e-mail, sprawdź skrzynkę i potem się zaloguj.",
    };
  }

  redirect("/ulubione");
}

export async function signOutAction() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }

  redirect("/");
}
