"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";

export function AuthNav() {
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const configured = Boolean(createClient());

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) {
      setReady(true);
      return;
    }

    let active = true;

    supabase.auth.getClaims().then(({ data }) => {
      if (!active) {
        return;
      }
      const claimEmail = data?.claims?.email;
      setEmail(typeof claimEmail === "string" ? claimEmail : null);
      setReady(true);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user.email ?? null);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  async function signOut() {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setEmail(null);
    router.push("/");
    router.refresh();
  }

  if (!ready) {
    return <span className="hidden h-8 w-16 sm:inline-block" aria-hidden="true" />;
  }

  if (!configured || !email) {
    return (
      <div className="hidden items-center gap-2 sm:flex">
        <Link href="/logowanie" className="text-sm text-muted-foreground hover:text-foreground">
          Zaloguj
        </Link>
        <Button render={<Link href="/rejestracja" />} size="sm">
          Załóż konto
        </Button>
      </div>
    );
  }

  return (
    <div className="hidden items-center gap-2 sm:flex">
      <Link href="/ulubione" className="text-sm text-muted-foreground hover:text-foreground">
        Ulubione
      </Link>
      <Button type="button" variant="ghost" size="sm" onClick={signOut}>
        Wyloguj
      </Button>
    </div>
  );
}
