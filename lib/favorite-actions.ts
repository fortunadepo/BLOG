"use server";

import { revalidatePath } from "next/cache";

import { addFavorite, removeFavorite, storySlugSchema } from "@/lib/favorites";

export async function toggleFavoriteAction(formData: FormData): Promise<void> {
  const slug = storySlugSchema.safeParse(formData.get("slug"));
  const shouldFavorite = formData.get("favorite") === "true";

  if (!slug.success) {
    return;
  }

  if (shouldFavorite) {
    await addFavorite(slug.data);
  } else {
    await removeFavorite(slug.data);
  }

  revalidatePath("/ulubione");
  revalidatePath(`/opowiadania/${slug.data}`);
}
