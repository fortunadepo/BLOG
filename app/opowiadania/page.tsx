import type { Metadata } from "next";

import { StoryCard } from "@/components/story-card";
import { getAllStories } from "@/lib/stories";

export const metadata: Metadata = {
  title: "Opowiadania",
  description:
    "Przeglądaj kolekcję opowiadań erotycznych Welin — literackie historie o intymności, napięciu i wolnym tempie.",
};

export default async function StoriesPage() {
  const stories = await getAllStories();

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.2em] text-gold uppercase">Kolekcja</p>
        <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
          Opowiadania
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Historie do czytania wieczorem — wolne, zmysłowe, napisane z myślą o kobiecej wrażliwości.
        </p>
      </header>

      <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {stories.map((story) => (
          <StoryCard key={story.slug} story={story} />
        ))}
      </div>
    </main>
  );
}
