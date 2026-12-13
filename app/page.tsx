import Link from "next/link";

import { StoryCard } from "@/components/story-card";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { getLatestStories, getTopStories } from "@/lib/stories";

export default async function HomePage() {
  const [latest, top] = await Promise.all([getLatestStories(3), getTopStories()]);

  return (
    <main>
      <section className="relative overflow-hidden border-b border-border/60">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 70% 50% at 80% 20%, color-mix(in srgb, var(--primary) 22%, transparent), transparent 60%), radial-gradient(ellipse 50% 40% at 10% 80%, color-mix(in srgb, var(--gold) 18%, transparent), transparent 55%)",
          }}
        />
        <div className="relative mx-auto flex min-h-[78vh] w-full max-w-6xl flex-col justify-end px-4 pb-16 pt-24 sm:px-6 sm:pb-20">
          <p className="animate-welin-fade text-xs font-medium tracking-[0.28em] text-gold uppercase">
            {siteConfig.name}
          </p>
          <h1 className="animate-welin-rise mt-4 max-w-3xl font-heading text-5xl leading-[1.05] font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Czytaj wolniej.
            <span className="block text-primary">Czuj głębiej.</span>
          </h1>
          <p className="animate-welin-rise mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg [animation-delay:120ms]">
            Opowiadania erotyczne dla kobiet — literackie, intymne, bez pośpiechu i bez taniego
            krzyku.
          </p>
          <div className="animate-welin-rise mt-8 flex flex-wrap gap-3 [animation-delay:220ms]">
            <Button render={<Link href="/opowiadania" />} size="lg">
              Przeglądaj opowiadania
            </Button>
            <Button render={<Link href="/top" />} variant="outline" size="lg">
              Zobacz top
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20" aria-labelledby="najnowsze-heading">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-gold uppercase">Kolekcja</p>
            <h2 id="najnowsze-heading" className="mt-2 font-heading text-3xl font-semibold tracking-tight">
              Polecane / Najnowsze
            </h2>
          </div>
          <Link href="/opowiadania" className="text-sm text-primary underline-offset-4 hover:underline">
            Wszystkie
          </Link>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((story) => (
            <StoryCard key={story.slug} story={story} />
          ))}
        </div>
      </section>

      <section
        className="border-y border-border/60 bg-card/50"
        aria-labelledby="top-heading"
      >
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="mb-3">
            <p className="text-xs font-medium tracking-[0.2em] text-gold uppercase">Wybór redakcji</p>
            <h2 id="top-heading" className="mt-2 font-heading text-3xl font-semibold tracking-tight">
              Top opowiadania
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
              Historie wyróżnione przez redakcję — nie ranking popularności.
            </p>
          </div>
          <div className="mt-8 grid gap-10 sm:grid-cols-2">
            {top.map((story, index) => (
              <StoryCard key={story.slug} story={story} rank={index + 1} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-16 sm:grid-cols-2 sm:px-6 sm:py-20">
        <div className="border border-border/70 bg-card/40 p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-semibold tracking-tight">Blog</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Notatki o pisaniu, czytaniu i klimacie Welin — w przygotowaniu.
          </p>
          <Link href="/blog" className="mt-4 inline-block text-sm text-primary underline-offset-4 hover:underline">
            Zapowiedź bloga
          </Link>
        </div>
        <div className="border border-border/70 bg-card/40 p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-semibold tracking-tight">Ankieta tygodnia</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Pytania do czytelniczek, które pomogą kształtować kolejne historie.
          </p>
          <Link
            href="/ankieta"
            className="mt-4 inline-block text-sm text-primary underline-offset-4 hover:underline"
          >
            Zobacz zapowiedź
          </Link>
        </div>
      </section>
    </main>
  );
}
