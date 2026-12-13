import type { Metadata } from "next";

import { StoryCard } from "@/components/story-card";
import { getTopStories } from "@/lib/stories";

export const metadata: Metadata = {
  title: "Top opowiadania",
  description:
    "Wybór redakcji Welin — wyróżnione opowiadania erotyczne o klimacie literatury premium.",
};

export default async function TopPage() {
  const stories = await getTopStories();

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.2em] text-gold uppercase">Wybór redakcji</p>
        <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
          Top opowiadania
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          To nie jest ranking popularności. To historie, które redakcja uznaje za szczególnie
          trafione w klimacie Welin.
        </p>
      </header>

      <div className="mt-12 grid gap-10 sm:grid-cols-2">
        {stories.map((story, index) => (
          <StoryCard key={story.slug} story={story} rank={index + 1} />
        ))}
      </div>
    </main>
  );
}
