import type { Metadata } from "next";
import Link from "next/link";

import { StoryCard } from "@/components/story-card";
import { Button } from "@/components/ui/button";
import { getCurrentUserId } from "@/lib/auth";
import { listFavoriteSlugs } from "@/lib/favorites";
import { getStoryBySlug } from "@/lib/stories";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata: Metadata = {
  title: "Ulubione",
  description: "Zapisane opowiadania na koncie Welin.",
  robots: { index: false, follow: false },
};

export default async function FavoritesPage() {
  if (!isSupabaseConfigured()) {
    return (
      <main className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="font-heading text-4xl font-semibold tracking-tight">Ulubione</h1>
        <p className="mt-4 text-muted-foreground">
          Ulubione pojawią się po podłączeniu kont Supabase.
        </p>
      </main>
    );
  }

  const userId = await getCurrentUserId();

  if (!userId) {
    return (
      <main className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="font-heading text-4xl font-semibold tracking-tight">Ulubione</h1>
        <p className="mt-4 text-muted-foreground">Zaloguj się, aby zobaczyć zapisane opowiadania.</p>
        <div className="mt-6">
          <Button render={<Link href="/logowanie" />}>Zaloguj się</Button>
        </div>
      </main>
    );
  }

  const favorites = await listFavoriteSlugs();
  const stories = (
    await Promise.all(favorites.map(async (favorite) => getStoryBySlug(favorite.slug)))
  ).filter((story) => story !== null);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.2em] text-gold uppercase">Konto</p>
        <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight">Ulubione</h1>
        <p className="mt-4 text-muted-foreground">Opowiadania zapisane na Twoim koncie.</p>
      </header>

      {stories.length === 0 ? (
        <p className="mt-10 text-muted-foreground">
          Nie masz jeszcze ulubionych.{" "}
          <Link href="/opowiadania" className="text-primary underline-offset-4 hover:underline">
            Przejdź do opowiadań
          </Link>
        </p>
      ) : (
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {stories.map((story) => (
            <StoryCard key={story.slug} story={story} />
          ))}
        </div>
      )}
    </main>
  );
}
