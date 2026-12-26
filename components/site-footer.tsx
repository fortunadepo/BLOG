import Link from "next/link";

import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border/70 bg-card/40">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-6">
        <div>
          <p className="font-heading text-xl font-semibold tracking-tight">{siteConfig.name}</p>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">{siteConfig.tagline}</p>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground" aria-label="Stopka">
          <Link href="/opowiadania" className="hover:text-foreground">
            Opowiadania
          </Link>
          <Link href="/top" className="hover:text-foreground">
            Top
          </Link>
          <Link href="/blog" className="hover:text-foreground">
            Blog
          </Link>
          <Link href="/ankieta" className="hover:text-foreground">
            Ankieta
          </Link>
          <Link href="/ulubione" className="hover:text-foreground">
            Ulubione
          </Link>
          <Link href="/logowanie" className="hover:text-foreground">
            Konto
          </Link>
        </nav>
      </div>
    </footer>
  );
}
