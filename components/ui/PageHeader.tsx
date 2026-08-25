type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description: string;
};

export default function PageHeader({
  eyebrow,
  title,
  description,
}: PageHeaderProps) {
  return (
    <div className="mx-auto max-w-[1440px] border-x border-border px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      {eyebrow && (
        <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
          {eyebrow}
        </p>
      )}
      <h1 className={`${eyebrow ? "mt-5" : ""} max-w-4xl text-4xl font-black leading-[0.98] tracking-[-0.05em] uppercase sm:text-6xl lg:text-7xl`}>
        {title}
      </h1>
      <p className="mt-7 max-w-2xl text-base leading-7 text-muted sm:text-lg">{description}</p>
    </div>
  );
}
