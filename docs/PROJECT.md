# Welin — PROJECT

## Cel projektu
Ekskluzywna, zmysłowa platforma z opowiadaniami erotycznymi dla kobiet. Klimat literatury premium, intymności i elegancji — bez taniej estetyki i wulgarnej pornografii.

Grupa docelowa: kobiety szukające wolnego, literackiego erotyku (slow burn, romans, napięcie).

## Architektura (Etap 1)
- **Stack:** Next.js App Router, TypeScript (`strict`), Tailwind CSS, shadcn/ui, pnpm.
- **Treści:** lokalne pliki MDX w `content/stories` (bez bazy i bez CMS).
- **Logika treści:** `lib/stories.ts` (odczyt plików, walidacja Zod, render MDX).
- **Motyw:** `next-themes` — ciepły papier (jasny) i ciepła czekolada (ciemny).
- **Hosting docelowy:** GitHub + Vercel (domena klienta dopiero po zgodzie Michała).

## Co już działa
- Inicjalizacja projektu + dokumentacja.
- Strona główna: nagłówek, najnowsze, top, placeholdery Blog / Ankieta.
- System opowiadań MDX (3 wpisy demo), lista, czytanie ze paskiem postępu.
- Dark Mode, modal 18+ (tylko warstwa wizualna klienta).
- SEO: `generateMetadata`, semantyczny HTML, `sitemap.xml`, `robots.txt`.

## Co zostało do zrobienia
- Etap 2+: baza (Supabase), konta, ulubione, ranking na realnych odczytach.
- Blog i Ankieta tygodnia — pełne treści.
- Analityka, CMP / Consent Mode v2, Meta Pixel + CAPI.
- Produkcyjne treści (po decyzji o bezpiecznym miejscu przechowywania).
- Docelowa domena i publikacja produkcyjna (wymaga zgody Michała).

## Znane ograniczenia
- Top to wybór redakcji (`isTop`), nie ranking popularności.
- Modal 18+ to zapis w `localStorage`, nie weryfikacja wieku.
- Demo teksty są bezpieczne i nienachalne (publiczne repozytorium).
