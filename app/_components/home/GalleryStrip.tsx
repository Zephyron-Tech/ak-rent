import CoverImage from "@/components/ui/CoverImage";

const photos = [
  {
    src: "/images/vanlife-mountain-view.jpg",
    alt: "Výhled z obytné dodávky na horské jezero",
    caption: "Mimo hlavní proud",
  },
  {
    src: "/images/Volkswagen-Grand-California-680-35.jpg",
    alt: "Volkswagen Grand California pod horami",
    caption: "Vlastní zázemí",
  },
  {
    src: "/images/couple-camper-morning.jpg",
    alt: "Pár sedící v obytné dodávce s výhledem na hory",
    caption: "Bez pevného itineráře",
  },
];

export default function GalleryStrip() {
  return (
    <section className="overflow-hidden border-b border-border bg-background-elevated">
      <div className="mx-auto grid max-w-[1440px] gap-5 border-x border-border px-5 py-14 sm:px-8 sm:py-20 md:grid-cols-[0.75fr_1.15fr_0.8fr] md:items-center lg:px-12 lg:py-28">
        {photos.map((photo, i) => (
          <figure
            key={photo.src}
            className={i === 1 ? "md:-translate-y-8" : i === 2 ? "md:translate-y-12" : ""}
          >
            <CoverImage
              src={photo.src}
              alt={photo.alt}
              className={i === 1 ? "aspect-[4/3]" : "aspect-[4/3] md:aspect-[3/5]"}
              sizes="(min-width: 768px) 34vw, 100vw"
              objectPosition={i === 1 ? "center" : "center 42%"}
            />
            <figcaption className="mt-4 flex items-center gap-3 font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
              <span className="text-accent">0{i + 1}</span>
              {photo.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
