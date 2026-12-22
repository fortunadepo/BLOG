import type { Metadata } from "next";
import Link from "next/link";

import { AuthForm } from "@/components/auth-form";
import { signInAction } from "@/lib/auth-actions";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata: Metadata = {
  title: "Logowanie",
  description: "Logowanie do konta Welin.",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  const configured = isSupabaseConfigured();

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-16 sm:px-6">
      <p className="text-xs font-medium tracking-[0.2em] text-gold uppercase">Konto</p>
      <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight">Logowanie</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Zaloguj się, aby zapisywać opowiadania w ulubionych. Czytanie pozostaje otwarte bez konta.
      </p>
      {configured ? (
        <AuthForm action={signInAction} submitLabel="Zaloguj się" />
      ) : (
        <p className="mt-8 text-sm text-muted-foreground">
          Konta nie są jeszcze podłączone. Po uzupełnieniu konfiguracji Supabase formularz zacznie działać.
        </p>
      )}
      <p className="mt-6 text-sm text-muted-foreground">
        Nie masz konta?{" "}
        <Link href="/rejestracja" className="text-primary underline-offset-4 hover:underline">
          Załóż konto
        </Link>
      </p>
    </main>
  );
}
