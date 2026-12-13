import type { Metadata } from "next";

import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = {
  title: "Blog",
  description: "Blog Welin — w przygotowaniu.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function BlogPage() {
  return (
    <main className="flex flex-1">
      <ComingSoon
        title="Blog"
        description="Tu pojawią się notatki o pisaniu, czytaniu i budowaniu klimatu Welin. Na razie to zapowiedź."
      />
    </main>
  );
}
