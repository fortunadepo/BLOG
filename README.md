# Welin

Ekskluzywna platforma z opowiadaniami erotycznymi dla kobiet — klimat literatury premium, intymności i elegancji.

## Stack
- Next.js (App Router) + TypeScript (`strict`)
- Tailwind CSS + shadcn/ui
- Treści lokalne: MDX w `content/stories`
- Supabase Auth + ulubione (`@supabase/supabase-js`, `@supabase/ssr`)
- pnpm

## Start lokalny

```bash
pnpm install
pnpm dev
```

Otwórz [http://localhost:3000](http://localhost:3000).

Skopiuj `.env.example` do `.env.local` i ustaw `NEXT_PUBLIC_SITE_URL`, jeśli budujesz sitemapę pod konkretny adres.

Konta i ulubione wymagają projektu Supabase. Wklej `supabase/migrations/20261222_favorites.sql` w SQL Editor, potem uzupełnij w `.env.local`:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (klucz publiczny anon / publishable)

Nie dodawaj klucza `service_role`. Bez tych zmiennych strona czytelnicza działa, a logowanie pokazuje komunikat o braku konfiguracji.

## Skrypty

| Komenda | Opis |
|---|---|
| `pnpm dev` | Serwer deweloperski |
| `pnpm build` | Build produkcyjny (weryfikacja po każdej zmianie) |
| `pnpm start` | Uruchomienie builda |
| `pnpm lint` | ESLint |

## Treści
Nowe opowiadanie = nowy plik `content/stories/moj-slug.mdx` z frontmatterem:

- `title`, `slug` (musi = nazwa pliku bez `.mdx`)
- `excerpt`, `readingTime`, `tags`
- `isTop`, `coverImage`, `publishedAt`

## Dokumentacja projektu
- `docs/PROJECT.md` — cel, status, TODO
- `docs/DECISIONS.md` — decyzje techniczne

## Git
Nie commituj bezpośrednio na `main`. Pracuj na gałęzi roboczej i scalaj dopiero po zgodzie Michała (push na `main` publikuje produkcję na Vercelu).
