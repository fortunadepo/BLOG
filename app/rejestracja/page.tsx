import type { Metadata } from "next";
import Link from "next/link";

import { AuthForm } from "@/components/auth-form";
import { signUpAction } from "@/lib/auth-actions";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata: Metadata = {
  title: "Rejestracja",
  description: "Rejestracja konta Welin.",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  const configured = isSupabaseConfigured();

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-16 sm:px-6">
      <p className="text-xs font-medium tracking-[0.2em] text-gold uppercase">Konto</p>
      <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight">Rejestracja</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Załóż konto e-mailem i hasłem. Konto służy do ulubionych — nie zastępuje potwierdzenia wieku.
      </p>
      {configured ? (
        <AuthForm action={signUpAction} submitLabel="Załóż konto" />
      ) : (
        <p className="mt-8 text-sm text-muted-foreground">
          Konta nie są jeszcze podłączone. Po uzupełnieniu konfiguracji Supabase formularz zacznie działać.
        </p>
      )}
      <p className="mt-6 text-sm text-muted-foreground">
        Masz już konto?{" "}
        <Link href="/logowanie" className="text-primary underline-offset-4 hover:underline">
          Zaloguj się
        </Link>
      </p>
    </main>
  );
}
