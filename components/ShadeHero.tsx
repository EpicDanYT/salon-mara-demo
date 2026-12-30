"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { site, shades, priceOf } from "@/content/site";
import Lock from "./Lock";

/** Tapping a lock of hair changes the colours of the whole website. */
export default function ShadeHero() {
  const [id, setId] = useState(shades[0].id);
  const shade = shades.find((s) => s.id === id) ?? shades[0];

  // Coming back from another page: keep the shade that was picked.
  useEffect(() => setId(document.documentElement.dataset.shade ?? shades[0].id), []);

  function pick(next: string) {
    setId(next);
    document.documentElement.dataset.shade = next;
  }

  return (
    <section className="grid overflow-hidden lg:min-h-[calc(100svh-7.5rem)] lg:grid-cols-[1fr_1fr]">
      <div className="edge order-2 flex flex-col justify-end pb-14 pt-8 lg:order-1 lg:pb-16 lg:pr-0">
        <h1 className="text-giant">{site.tagline}</h1>
        <p className="mt-7 max-w-md text-xl">{site.subhead}</p>

        <div className="mt-8 border-t-2 border-ink pt-5 lg:max-w-lg" aria-live="polite">
          <p className="font-display text-mid font-semibold">{shade.name}</p>
          <p className="mt-1">{shade.line}</p>
          <p className="mt-1 font-semibold">{shade.service}, {priceOf(shade.service)}</p>
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href={`/book/?s=${encodeURIComponent(shade.service)}&shade=${shade.name}`} className="btn-ink">Ask about {shade.name}</Link>
          <Link href="/services/" className="btn-line">See all prices</Link>
        </div>
      </div>

      <div className="order-1 grid grid-cols-6 items-start gap-1 px-3 sm:px-10 lg:order-2 lg:gap-2 lg:pl-0" role="group" aria-label="Choose a hair shade">
        {shades.map((s) => (
          <button key={s.id} type="button" aria-pressed={s.id === id} onClick={() => pick(s.id)} className="lock pb-3 text-center">
            <Lock hair={s.hair} wave={s.wave} turns={s.turns} length={s.length} />
            <span className={`mt-2 inline-block text-xs font-semibold sm:text-base ${s.id === id ? "underline decoration-2 underline-offset-4" : ""}`}>{s.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
