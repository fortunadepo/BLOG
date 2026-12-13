import { evaluate } from "@mdx-js/mdx";
import matter from "gray-matter";
import fs from "node:fs/promises";
import path from "node:path";
import * as runtime from "react/jsx-runtime";
import { z } from "zod";

import { useMDXComponents } from "@/mdx-components";

const storiesDirectory = path.join(process.cwd(), "content/stories");

const storyFrontmatterSchema = z.object({
  title: z.string().min(1),
  slug: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug może zawierać tylko małe litery, cyfry i myślniki"),
  excerpt: z.string().min(1),
  readingTime: z.coerce.number().positive(),
  tags: z.array(z.string().min(1)).min(1),
  isTop: z.boolean().default(false),
  coverImage: z.string().min(1),
  publishedAt: z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
    message: "publishedAt musi być poprawną datą ISO",
  }),
});

export type StoryMeta = z.infer<typeof storyFrontmatterSchema>;

export type Story = StoryMeta & {
  content: string;
};

async function readStoryFiles(): Promise<string[]> {
  const entries = await fs.readdir(storiesDirectory);
  return entries.filter((file) => file.endsWith(".mdx")).sort();
}

function parseStory(raw: string, filename: string): Story {
  const { data, content } = matter(raw);
  const parsed = storyFrontmatterSchema.safeParse(data);

  if (!parsed.success) {
    throw new Error(`Niepoprawne metadane w ${filename}: ${parsed.error.message}`);
  }

  const slugFromFile = filename.replace(/\.mdx$/, "");
  if (parsed.data.slug !== slugFromFile) {
    throw new Error(
      `Slug w ${filename} („${parsed.data.slug}”) musi być taki sam jak nazwa pliku („${slugFromFile}”).`,
    );
  }

  return {
    ...parsed.data,
    content: content.trim(),
  };
}

export async function getAllStories(): Promise<StoryMeta[]> {
  "use cache";

  const files = await readStoryFiles();
  const stories = await Promise.all(
    files.map(async (file) => {
      const raw = await fs.readFile(path.join(storiesDirectory, file), "utf8");
      const { content: _content, ...meta } = parseStory(raw, file);
      return meta;
    }),
  );

  return stories.sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
  );
}

export async function getLatestStories(limit = 6): Promise<StoryMeta[]> {
  "use cache";

  const stories = await getAllStories();
  return stories.slice(0, limit);
}

export async function getTopStories(): Promise<StoryMeta[]> {
  "use cache";

  const stories = await getAllStories();
  return stories.filter((story) => story.isTop);
}

export async function getStoryBySlug(slug: string): Promise<Story | null> {
  "use cache";

  const filename = `${slug}.mdx`;
  const filePath = path.join(storiesDirectory, filename);

  try {
    const raw = await fs.readFile(filePath, "utf8");
    return parseStory(raw, filename);
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "ENOENT") {
      return null;
    }
    throw error;
  }
}

export async function getStorySlugs(): Promise<string[]> {
  "use cache";

  const stories = await getAllStories();
  return stories.map((story) => story.slug);
}

export async function renderStoryContent(source: string) {
  const components = useMDXComponents();
  const { default: Content } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [],
  });

  return Content({ components });
}

export function formatPublishedAt(date: string): string {
  return new Intl.DateTimeFormat("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}
