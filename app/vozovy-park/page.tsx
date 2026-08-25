import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";
import CoverImage from "@/components/ui/CoverImage";
import { vehicle } from "@/lib/vehicles";

export const metadata: Metadata = {
  title: "VW Grand California 680 4MOTION",
  description: "Detail expedičního obytného vozu VW Grand California 680 4MOTION.",
};

const specs = [
  ["Pohon", vehicle.drivetrain],
  ["Podvozek", vehicle.platform],
  ["Délka", vehicle.length],
  ["Koncepce", "Obytný vůz"],
];

const equipment = [
  "Kuchyňské zázemí",
  "Koupelna a toaleta",
  "Vytápění obytné části",
  "Úložný prostor pro delší cestu",
];

export default function VozovyParkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Jediný model flotily"
        title="Grand California 680 4MOTION"
        description="Velký obytný prostor, pohon všech kol a vybavení pro cestu bez závislosti na hotelu nebo pevném itineráři."
      />

      <section className="border-y border-border">
        <div className="mx-auto max-w-[1440px] border-x border-border xl:grid xl:grid-cols-[1.35fr_0.65fr]">
          <div className="border-b border-border xl:border-r xl:border-b-0">
            <CoverImage
              src="/images/grand-california-680.jpg"
              alt="Volkswagen Grand California 680, pohled zezadu a z boku"
              className="h-[320px] min-[375px]:h-[400px] sm:h-[520px] xl:h-[760px]"
              sizes="(min-width: 1280px) 68vw, 100vw"
              objectPosition="62% center"
            />
          </div>
          <div className="flex flex-col justify-between px-5 py-12 sm:px-8 xl:px-10 xl:py-14">
            <dl className="grid grid-cols-2 gap-px border border-border bg-border">
              {specs.map(([label, value]) => (
                <div key={label} className="min-h-28 min-w-0 bg-background p-4">
                  <dt className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">{label}</dt>
                  <dd className="mt-5 break-words font-mono text-sm leading-5">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-12">
              <p className="text-sm leading-6 text-muted">
                Ceny a konkrétní dostupnost se zobrazí v rezervačním systému po jeho napojení.
              </p>
              <Button href="/rezervace" className="mt-7 w-full">Vybrat termín</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1440px] border-x border-border px-5 py-20 sm:px-8 lg:grid lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:px-12 lg:py-28">
          <div>
            <h2 className="text-4xl font-black leading-[0.98] tracking-[-0.05em] uppercase sm:text-5xl">
              Zázemí, které jede s vámi.
            </h2>
            <p className="mt-6 max-w-md text-base leading-7 text-muted">
              Grand California kombinuje obytný komfort s robustním základem Crafteru. Detailní výbavu doplníme podle konkrétní konfigurace vozu.
            </p>
          </div>
          <ul className="mt-12 border-t border-border lg:mt-0">
            {equipment.map((item, index) => (
              <li key={item} className="grid grid-cols-[48px_1fr] items-center gap-4 border-b border-border py-6">
                <span className="inline-flex h-9 w-9 items-center justify-center border border-accent/55 bg-accent/8 font-mono text-[11px] text-accent">0{index + 1}</span>
                <span className="text-lg font-bold tracking-[-0.025em]">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
