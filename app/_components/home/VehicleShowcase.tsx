import Button from "@/components/ui/Button";
import CoverImage from "@/components/ui/CoverImage";

const specs = [
  { label: "Model", value: "Grand California 680" },
  { label: "Pohon", value: "4MOTION / 4×4" },
  { label: "Základ", value: "Volkswagen Crafter" },
  { label: "Délka", value: "6,84 m" },
];

export default function VehicleShowcase() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-[1440px] border-x border-border xl:grid xl:min-h-[760px] xl:grid-cols-[1.35fr_0.65fr] 2xl:min-h-[860px]">
        <div className="border-b border-border xl:border-r xl:border-b-0">
          <CoverImage
            src="/images/grand-california-berlin-front.jpg"
            alt="Volkswagen Grand California, pohled zepředu a z boku"
            className="h-[360px] min-[375px]:h-[430px] sm:h-[560px] xl:h-full"
            sizes="(min-width: 1280px) 68vw, 100vw"
            objectPosition="58% center"
          />
        </div>

        <div className="flex flex-col justify-between px-5 py-14 sm:px-8 xl:px-10 xl:py-16">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">Jeden model / bez kompromisu</p>
            <h2 className="display-heading mt-6 text-4xl font-black leading-[0.94] tracking-[-0.045em] uppercase sm:text-5xl xl:text-6xl">
              Grand California 680.
            </h2>
            <p className="mt-6 max-w-md text-base leading-7 text-muted">
              Komfort plnohodnotného obytného vozu na podvozku, který se nezalekne horší cesty ani zimního rána.
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-px border border-border bg-border sm:mt-12">
              {specs.map((spec) => (
                <div key={spec.label} className="min-h-28 min-w-0 bg-background/95 p-4">
                  <dt className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
                    {spec.label}
                  </dt>
                  <dd className="mt-5 break-words font-mono text-sm leading-5">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <Button href="/vozovy-park" className="mt-10 w-full">
            Prohlédnout vůz
          </Button>
        </div>
      </div>
    </section>
  );
}
