import Image from "next/image";

type CoverImageProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  loading?: "eager" | "lazy";
  objectPosition?: string;
  imageClassName?: string;
};

export default function CoverImage({
  src,
  alt,
  className = "",
  sizes = "100vw",
  priority = false,
  loading,
  objectPosition,
  imageClassName = "",
}: CoverImageProps) {
  return (
    <div
      className={`photo-grade relative w-full overflow-hidden bg-background-elevated ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        preload={priority}
        loading={loading}
        className={`object-cover object-center ${imageClassName}`}
        style={objectPosition ? { objectPosition } : undefined}
      />
    </div>
  );
}
