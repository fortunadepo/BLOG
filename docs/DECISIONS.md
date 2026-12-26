# Welin — DECISIONS

## 2026-12-13 — Nazwa robocza Welin
**Decyzja:** marka robocza „Welin” (skojarzenie z gładkim, szlachetnym papierem).  
**Dlaczego:** krótka, nie brzmi wulgarnie, pasuje do klimatu czytania.  
**Skutek:** zmiana nazwy później dotknie logo, tytułów i metadanych.

## 2026-12-13 — Treści MDX zamiast bazy w Etapie 1
**Decyzja:** opowiadania w `content/stories/*.mdx`, odczyt w `lib/stories.ts`, walidacja Zod.  
**Dlaczego:** szybki start bez Supabase, pełny HTML dla SEO, łatwe dokładanie plików.  
**Skutek:** nowa historia pojawia się po buildzie/deployu.

## 2026-12-13 — Render MDX przez `@mdx-js/mdx` + gray-matter
**Decyzja:** metadane przez `gray-matter`, treść przez `evaluate` z `@mdx-js/mdx`. Nie używamy wrappera `@next/mdx` w `next.config`.  
**Dlaczego:** `next-mdx-remote` jest porzucone; Turbopack nie serializuje `remarkPlugins` z `@next/mdx`; folder `content/stories` ma działać jak kolekcja plików.  
**Skutek:** wrzucasz plik `.mdx` z poprawnym frontmatterem i slugiem = nazwą pliku.

## 2026-12-13 — Top = wybór redakcji
**Decyzja:** sekcja „Top opowiadania” filtruje `isTop: true`, bez fałszywych liczb czytelniczek.  
**Dlaczego:** bez realnych danych o odczytach nie wolno udawać popularności.  
**Skutek:** po podłączeniu analityki / bazy ranking może stać się realny.

## 2026-12-13 — Modal 18+ tylko po stronie klienta
**Decyzja:** overlay w React (`localStorage`), treść HTML zawsze w SSR.  
**Dlaczego:** Google ma zobaczyć pełną treść; bramka nie może chować tekstu przed robotem.  
**Skutek:** bez JS bramka się nie pokaże — to zamierzone.

## 2026-12-13 — Motyw bez „system”
**Decyzja:** tylko `light` i `dark`, domyślnie jasny papier.  
**Dlaczego:** systemowy dark bywa zimny i psuje paletę warm luxury.  
**Skutek:** przełącznik ma dwa stany, nie trzy.

## 2026-12-22 — Etap 2: konta i ulubione na Supabase
**Decyzja:** Auth e-mail/hasło przez Supabase Auth; ulubione w tabeli `favorites` (slug MDX) z RLS tylko dla `auth.uid()`. Sesja w ciasteczkach przez `@supabase/ssr`.  
**Dlaczego:** stack wymaga Supabase Auth i RLS; `@supabase/ssr` jest oficjalnym adapterem ciasteczek dla `@supabase/supabase-js` w App Router, nie ORM-em.  
**Skutek:** opowiadania zostają w MDX i w HTML z serwera. Strony kont mają `noindex` i nie wchodzą do sitemapy. Klucza `service_role` nie używamy.

## 2026-12-13 — Git: tylko gałęzie robocze
**Decyzja:** praca na `cursor/...-2eb6`, merge do `main` wyłącznie po zgodzie Michała.  
**Dlaczego:** push na `main` = publikacja produkcyjna na Vercelu.
