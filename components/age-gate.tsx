"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

const STORAGE_KEY = "welin-age-confirmed";

export function AgeGate() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const confirmed = window.localStorage.getItem(STORAGE_KEY);
      if (confirmed !== "true") {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  function confirmAge() {
    try {
      window.localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // localStorage może być niedostępne — i tak chowamy warstwę wizualną.
    }
    setVisible(false);
  }

  if (!visible) {
    return null;
  }

  return (
    <div
      className="animate-welin-fade fixed inset-0 z-50 flex items-end justify-center bg-[#1a1411]/55 p-4 backdrop-blur-[2px] sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
      aria-describedby="age-gate-desc"
    >
      <div className="w-full max-w-md border border-border/80 bg-card p-6 text-card-foreground shadow-xl shadow-primary/10 sm:p-8">
        <p className="mb-2 text-xs font-medium tracking-[0.2em] text-gold uppercase">
          {siteConfig.name}
        </p>
        <h2 id="age-gate-title" className="font-heading text-2xl font-semibold tracking-tight">
          Treści dla osób pełnoletnich
        </h2>
        <p id="age-gate-desc" className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {siteConfig.name} publikuje opowiadania erotyczne dla dorosłych. Potwierdź, że masz
          ukończone 18 lat. To prośba o zgodę — nie zastępuje weryfikacji wieku.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button type="button" className="flex-1" onClick={confirmAge}>
            Mam 18 lat lub więcej
          </Button>
          <Button
            nativeButton={false}
            render={<a href="https://www.google.com" />}
            variant="outline"
            className="flex-1"
          >
            Wyjdź
          </Button>
        </div>
      </div>
    </div>
  );
}
