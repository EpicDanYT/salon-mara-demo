"use client";
import Photo from "./Photo";
import { useShade } from "./useShade";
import { photos, shades, site } from "@/content/site";

/** The paintwork in the photo is grey. A layer cut to the shape of the paint
 *  colours it in, so the shop always matches the chosen hair shade. */
const mask = "url(/photos/shopfront-paint.webp) center / 100% 100% no-repeat";

export default function Shopfront({ className = "" }: { className?: string }) {
  const [id, pick] = useShade();

  return (
    <div className={className}>
      <div className="relative isolate aspect-[4/3] [container-type:inline-size]">
        <Photo {...photos.shopfront} className="absolute inset-0 h-full w-full" />
        <div aria-hidden="true" className="absolute inset-0 bg-paint mix-blend-multiply transition-colors duration-700" style={{ mask, WebkitMask: mask }} />
        <p aria-hidden="true" className="absolute inset-x-0 top-[17.4%] flex h-[11.2%] items-center justify-center font-display font-semibold leading-none text-tint transition-colors duration-700" style={{ fontSize: "7.4cqw", letterSpacing: "-0.02em" }}>
          {site.name}
        </p>
      </div>
      <div className="edge flex flex-wrap items-center gap-x-5 gap-y-2 py-5" role="group" aria-label="Paint the shop">
        <p className="font-semibold">Paint the shop</p>
        <div className="flex gap-1">
          {shades.map((s) => (
            <button key={s.id} type="button" data-shade={s.id} aria-label={s.name} aria-pressed={s.id === id} onClick={() => pick(s.id)} className="grid h-11 w-11 place-items-center rounded-full">
              <span className={`h-8 w-8 rounded-full bg-paint ${s.id === id ? "outline outline-[3px] outline-offset-2 outline-ink" : ""}`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
