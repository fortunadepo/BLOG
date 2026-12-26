import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { FavoriteButton } from "@/components/favorite-button";
import { ReadingProgress } from "@/components/reading-progress";
import { siteConfig } from "@/lib/site";
import {
  formatPublishedAt,
  getStoryBySlug,
  getStorySlugs,
  renderStoryContent,
} from "@/lib/stories";

export async function generateStaticParams() {
  const slugs = await getStorySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/opowiadania/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const story = await getStoryBySlug(slug);

  if (!story) {
    return {
      title: "Nie znaleziono opowiadania",
    };
  }

  return {
    title: story.title,
    description: story.excerpt,
    openGraph: {
      title: story.title,
      description: story.excerpt,
      type: "article",
      publishedTime: story.publishedAt,
      images: [{ url: story.coverImage, alt: `Okładka: ${story.title}` }],
    },
    alternates: {
      canonical: `/opowiadania/${story.slug}`,
    },
  };
}

export default async function StoryPage({ params }: PageProps<"/opowiadania/[slug]">) {
  const { slug } = await params;
  const story = await getStoryBySlug(slug);

  if (!story) {
    notFound();
  }

  const content = await renderStoryContent(story.content);

  return (
    <>
      <ReadingProgress />
      <main className="pb-20">
        <article>
          <header className="border-b border-border/60">
            <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end lg:py-14">
              <div className="relative mx-auto aspect-[2/3] w-full max-w-sm overflow-hidden bg-secondary lg:mx-0">
                <Image
                  src={story.coverImage}
                  alt={`Okładka: ${story.title}`}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 80vw, 360px"
                />
              </div>
              <div>
                <p className="text-xs font-medium tracking-[0.2em] text-gold uppercase">
                  {siteConfig.name}
                </p>
                <h1 className="mt-3 font-heading text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
                  {story.title}
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                  {story.excerpt}
                </p>
                <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
                  <span>{story.readingTime} min czytania</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={story.publishedAt}>{formatPublishedAt(story.publishedAt)}</time>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tagi klimatu">
                  {story.tags.map((tag) => (
                    <li
                      key={tag}
                      className="border border-border/80 bg-secondary/50 px-2.5 py-1 text-xs tracking-wide text-foreground uppercase"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <FavoriteButton slug={story.slug} />
                </div>
                <p className="mt-6">
                  <Link
                    href="/opowiadania"
                    className="text-sm text-primary underline-offset-4 hover:underline"
                  >
                    ← Wróć do opowiadań
                  </Link>
                </p>
              </div>
            </div>
          </header>

          <div
            data-reading-content
            className="prose-story mx-auto w-full max-w-[40rem] px-4 pt-10 text-[1.125rem] sm:px-6 sm:pt-14"
          >
            {content}
          </div>
        </article>
      </main>
    </>
  );
}
