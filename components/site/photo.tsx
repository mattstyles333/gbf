type Variants = { w: number; h: number; widths: number[] };
const manifest: Record<string, Variants> = JSON.parse(process.env.PHOTO_MANIFEST ?? "{}");

export function Photo({
  src,
  alt,
  width,
  height,
  sizes = "100vw",
  priority = false,
  className,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const variants = manifest[src];
  const original = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={width ?? variants?.w}
      height={height ?? variants?.h}
      sizes={sizes}
      decoding="async"
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      className={className}
    />
  );
  if (!variants?.widths?.length) return original;

  const stem = src.replace(/^\/images\//, "/_img/").replace(/\.[^.]+$/, "");
  return (
    <picture className="contents">
      {["avif", "webp"].map((format) => (
        <source
          key={format}
          type={`image/${format}`}
          sizes={sizes}
          srcSet={variants.widths.map((w) => `${stem}-${w}.${format} ${w}w`).join(", ")}
        />
      ))}
      {original}
    </picture>
  );
}
