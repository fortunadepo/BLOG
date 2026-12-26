# Welin — PROJECT

## Cel projektu
Ekskluzywna, zmysłowa platforma z opowiadaniami erotycznymi dla kobiet. Klimat literatury premium, intymności i elegancji — bez taniej estetyki i wulgarnej pornografii.

Grupa docelowa: kobiety szukające wolnego, literackiego erotyku (slow burn, romans, napięcie).

## Architektura
- **Stack:** Next.js App Router, TypeScript (`strict`), Tailwind CSS, shadcn/ui, pnpm.
- **Treści:** lokalne pliki MDX w `content/stories`.
- **Konta i ulubione:** Supabase Auth (e-mail/hasło) + tabela `favorites` z RLS.
- **Logika:** `lib/stories.ts`, `lib/auth.ts`, `lib/favorites.ts`, klienty w `lib/supabase/`.
- **Motyw:** `next-themes` — ciepły papier i ciepła czekolada.
- **Hosting docelowy:** GitHub + Vercel (domena klienta dopiero po zgodzie Michała).

## Co już działa
- Etap 1: strona główna, MDX, czytanie, Dark Mode, modal 18+, SEO.
- Etap 2 w kodzie: SQL ulubionych z RLS, strony `/logowanie`, `/rejestracja`, `/ulubione`, przycisk ulubionych, sesja w nagłówku.
- Bez kluczy Supabase publiczne strony działają; formularze kont pokazują komunikat o braku konfiguracji.

## Co zostało do zrobienia
- Michał zakłada projekt Supabase i wkleja SQL z `supabase/migrations/20261222_favorites.sql`.
- Uzupełnić lokalnie `.env.local` oraz później Vercel: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- Test na żywo: rejestracja, logowanie, RLS na dwóch kontach.
- Ranking na realnych odczytach.
- Blog i Ankieta tygodnia — pełne treści.
- Analityka, CMP / Consent Mode v2, Meta Pixel + CAPI.
- Produkcyjne treści.
- Docelowa domena i publikacja produkcyjna (wymaga zgody Michała).

## Znane ograniczenia
- Top to wybór redakcji (`isTop`), nie ranking popularności.
- Modal 18+ to zapis w `localStorage`, nie weryfikacja wieku.
- Konto nie jest weryfikacją wieku.
- Demo teksty są bezpieczne i nienachalne (publiczne repozytorium).
- Klucza `service_role` nie używamy.
