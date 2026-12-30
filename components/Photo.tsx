import Image from "next/image";

/** A photo that fills its box. Every photo is listed in content/site.ts. */
export default function Photo({ src, alt, className = "", position, priority = false }: {
  src: string;
  alt: string;
  className?: string;
  position?: string;
  priority?: boolean;
}) {
  return (
    <div className={`overflow-hidden ${/absolute/.test(className) ? "" : "relative"} ${className}`}>
      <Image src={src} alt={alt} fill priority={priority} sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" style={{ objectPosition: position }} />
    </div>
  );
}
