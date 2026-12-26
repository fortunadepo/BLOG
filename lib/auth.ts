import { z } from "zod";

import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const authCredentialsSchema = z.object({
  email: z.string().trim().email("Podaj poprawny adres e-mail."),
  password: z.string().min(8, "Hasło musi mieć co najmniej 8 znaków."),
});

export type AuthCredentials = z.infer<typeof authCredentialsSchema>;

export type AuthActionState = {
  error: string | null;
  message: string | null;
};

export async function getCurrentUserId(): Promise<string | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const subject = data?.claims?.sub;

  return typeof subject === "string" ? subject : null;
}

export async function getCurrentUserEmail(): Promise<string | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const email = data?.claims?.email;

  return typeof email === "string" ? email : null;
}
