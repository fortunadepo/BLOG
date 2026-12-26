import { z } from "zod";

import { getCurrentUserId } from "@/lib/auth";
import { getStoryBySlug } from "@/lib/stories";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export const storySlugSchema = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Niepoprawny identyfikator opowiadania.");

const favoriteRowSchema = z.object({
  story_slug: storySlugSchema,
  created_at: z.string(),
});

export type FavoriteStory = {
  slug: string;
  createdAt: string;
};

export async function listFavoriteSlugs(): Promise<FavoriteStory[]> {
  if (!isSupabaseConfigured()) {
    return [];
  }

  const userId = await getCurrentUserId();
  if (!userId) {
    return [];
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("favorites")
    .select("story_slug, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error("Nie udało się odczytać ulubionych.");
  }

  const rows = z.array(favoriteRowSchema).safeParse(data ?? []);
  if (!rows.success) {
    throw new Error("Ulubione mają niepoprawny format.");
  }

  return rows.data.map((row) => ({
    slug: row.story_slug,
    createdAt: row.created_at,
  }));
}

export async function isFavoriteSlug(slug: string): Promise<boolean> {
  const parsed = storySlugSchema.safeParse(slug);
  if (!parsed.success || !isSupabaseConfigured()) {
    return false;
  }

  const userId = await getCurrentUserId();
  if (!userId) {
    return false;
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("favorites")
    .select("story_slug")
    .eq("user_id", userId)
    .eq("story_slug", parsed.data)
    .maybeSingle();

  if (error) {
    return false;
  }

  return Boolean(data);
}

export async function addFavorite(slug: string): Promise<{ error: string | null }> {
  const parsed = storySlugSchema.safeParse(slug);
  if (!parsed.success) {
    return { error: "Niepoprawne opowiadanie." };
  }

  if (!isSupabaseConfigured()) {
    return { error: "Ulubione nie są jeszcze podłączone." };
  }

  const userId = await getCurrentUserId();
  if (!userId) {
    return { error: "Zaloguj się, aby zapisać ulubione." };
  }

  const story = await getStoryBySlug(parsed.data);
  if (!story) {
    return { error: "Nie znaleziono tego opowiadania." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("favorites").insert({
    user_id: userId,
    story_slug: parsed.data,
  });

  if (error) {
    if (error.code === "23505") {
      return { error: null };
    }
    return { error: "Nie udało się zapisać ulubionego." };
  }

  return { error: null };
}

export async function removeFavorite(slug: string): Promise<{ error: string | null }> {
  const parsed = storySlugSchema.safeParse(slug);
  if (!parsed.success) {
    return { error: "Niepoprawne opowiadanie." };
  }

  if (!isSupabaseConfigured()) {
    return { error: "Ulubione nie są jeszcze podłączone." };
  }

  const userId = await getCurrentUserId();
  if (!userId) {
    return { error: "Zaloguj się, aby zmienić ulubione." };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("favorites")
    .delete()
    .eq("user_id", userId)
    .eq("story_slug", parsed.data);

  if (error) {
    return { error: "Nie udało się usunąć ulubionego." };
  }

  return { error: null };
}
