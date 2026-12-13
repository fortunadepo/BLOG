import Image from "next/image";
import Link from "next/link";

import type { StoryMeta } from "@/lib/stories";

type StoryCardProps = {
  story: StoryMeta;
  rank?: number;
};

export function StoryCard({ story, rank }: StoryCardProps) {
  return (
    <article className="group">
      <Link
        href={`/opowiadania/${story.slug}`}
        className="block outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <div className="relative aspect-[2/3] overflow-hidden bg-secondary">
          <Image
            src={story.coverImage}
            alt={`Okładka: ${story.title}`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          {typeof rank === "number" ? (
            <span className="absolute top-3 left-3 bg-background/90 px-2.5 py-1 font-heading text-sm font-semibold text-foreground backdrop-blur-sm">
              #{rank}
            </span>
          ) : null}
        </div>
        <div className="pt-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tracking-wide text-muted-foreground uppercase">
            <span>{story.readingTime} min</span>
            <span aria-hidden="true">·</span>
            <span>{story.tags.slice(0, 2).join(" · ")}</span>
          </div>
          <h3 className="mt-2 font-heading text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
            {story.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {story.excerpt}
          </p>
        </div>
      </Link>
    </article>
  );
}
