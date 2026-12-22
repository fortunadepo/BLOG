"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { toggleFavoriteAction } from "@/lib/favorite-actions";
import { createClient } from "@/lib/supabase/client";

type FavoriteButtonProps = {
  slug: string;
};

export function FavoriteButton({ slug }: FavoriteButtonProps) {
  const [ready, setReady] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [favorite, setFavorite] = useState(false);
  const configured = Boolean(createClient());

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) {
      setReady(true);
      return;
    }

    let active = true;
    const client = supabase;

    async function load() {
      const { data } = await client.auth.getClaims();
      const userId = data?.claims?.sub;
      if (!active) {
        return;
      }

      if (typeof userId !== "string") {
        setSignedIn(false);
        setFavorite(false);
        setReady(true);
        return;
      }

      setSignedIn(true);
      const { data: row } = await client
        .from("favorites")
        .select("story_slug")
        .eq("user_id", userId)
        .eq("story_slug", slug)
        .maybeSingle();

      if (active) {
        setFavorite(Boolean(row));
        setReady(true);
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, [slug]);

  if (!configured) {
    return <p className="text-sm text-muted-foreground">Ulubione pojawią się po podłączeniu kont.</p>;
  }

  if (!ready) {
    return <p className="text-sm text-muted-foreground">Sprawdzam ulubione…</p>;
  }

  if (!signedIn) {
    return (
      <Button render={<Link href="/logowanie" />} variant="outline">
        Zaloguj się, aby dodać do ulubionych
      </Button>
    );
  }

  return (
    <form
      action={async (formData) => {
        await toggleFavoriteAction(formData);
        setFavorite((current) => !current);
      }}
    >
      <input type="hidden" name="slug" value={slug} />
      <input type="hidden" name="favorite" value={favorite ? "false" : "true"} />
      <Button type="submit" variant={favorite ? "secondary" : "default"}>
        {favorite ? "Usuń z ulubionych" : "Dodaj do ulubionych"}
      </Button>
    </form>
  );
}
