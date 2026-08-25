import Button from "@/components/ui/Button";
import CoverImage from "@/components/ui/CoverImage";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden border-b border-border py-16 sm:py-24 lg:py-32">
      <div className="absolute inset-0">
        <CoverImage
          src="/images/vw-grand-california-preview-video-stage.webp"
          alt="Volkswagen Grand California v horské krajině"
          className="h-full"
          sizes="100vw"
          loading="eager"
          imageClassName="object-[70%_center] sm:object-center"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,20,22,0.96),rgba(20,20,22,0.7),rgba(20,20,22,0.42))]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <h2 className="display-heading text-4xl font-black leading-[0.95] tracking-[-0.045em] uppercase sm:text-6xl lg:text-7xl">
          <span className="block">Kam pojedete,</span>
          <span className="block">je na vás.</span>
        </h2>
        <p className="mt-7 max-w-lg text-base leading-7 text-foreground/75">
          Vyberte termín. Trasu můžete začít řešit až potom.
        </p>
        <Button href="/rezervace" className="mt-9">
          Vybrat termín
        </Button>
      </div>
    </section>
  );
}
