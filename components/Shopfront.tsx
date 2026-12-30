import Photo from "./Photo";
import { photos, site } from "@/content/site";

/** The photo has a blank black sign above the window, so the name goes on it. */
export default function Shopfront({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-[800/623] [container-type:inline-size] ${className}`}>
      <Photo {...photos.shopfront} className="absolute inset-0 h-full w-full" />
      <p aria-hidden="true" className="absolute inset-x-0 top-[10.5%] flex h-[14%] items-center justify-center font-display font-semibold text-tint" style={{ fontSize: "8cqw", letterSpacing: "-0.02em" }}>
        {site.name}
      </p>
    </div>
  );
}
