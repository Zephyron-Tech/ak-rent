import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import BookingFlow from "@/app/rezervace/_components/BookingFlow";

export const metadata: Metadata = {
  title: "Rezervace",
  description: "Vyberte předběžný termín pronájmu VW Grand California 680 4MOTION.",
};

export const dynamic = "force-dynamic";

export default function RezervacePage() {
  const today = new Date().toISOString().slice(0, 10);

  return (
    <>
      <PageHeader
        eyebrow="Online rezervace"
        title="Začněte termínem."
        description="Vyberte volné dny, doplňte posádku a zkontrolujte rezervaci. Dostupnost je v prototypu ukázková."
      />
      <BookingFlow today={today} />
    </>
  );
}
