import type { Metadata } from "next";

import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = {
  title: "Ankieta tygodnia",
  description: "Ankieta tygodnia Welin — w przygotowaniu.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SurveyPage() {
  return (
    <main className="flex flex-1">
      <ComingSoon
        title="Ankieta tygodnia"
        description="Krótkie pytania do czytelniczek, które pomogą wybierać kolejne klimaty i historie. Wkrótce."
      />
    </main>
  );
}
