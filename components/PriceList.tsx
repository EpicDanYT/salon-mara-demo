"use client";
import Link from "next/link";
import { useState } from "react";
import { pricing, priceOf, dollars } from "@/content/site";

/** Tap services to add them to a docket that shows the total. */
export default function PriceList() {
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (name: string) => setPicked((p) => (p.includes(name) ? p.filter((n) => n !== name) : [...p, name]));

  const total = picked.reduce((sum, name) => sum + dollars(priceOf(name)), 0);
  const isFrom = picked.some((name) => priceOf(name).startsWith("from"));
  const totalText = `${isFrom ? "from " : ""}$${total}`;
  const href = `/book/${picked.length ? `?s=${picked.map(encodeURIComponent).join("~")}` : ""}`;

  return (
    <div className="grid gap-14 lg:grid-cols-[1fr_24rem] lg:items-start lg:gap-20">
      <div className="space-y-16">
        {pricing.map((group) => (
          <section key={group.title}>
            <h2 className="text-big">{group.title}</h2>
            {group.blurb && <p className="mt-3 max-w-xl">{group.blurb}</p>}
            <ul className="mt-6 border-t-2 border-ink">
              {group.items.map((item) => {
                const on = picked.includes(item.name);
                return (
                  <li key={item.name} className="border-b-2 border-ink">
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(item.name)}
                      className={`grid w-full grid-cols-[1.75rem_1fr_auto] items-baseline gap-x-3 px-2 py-4 text-left transition-colors sm:px-4 ${on ? "bg-ink text-tint" : "hover:bg-paper"}`}
                    >
                      <span aria-hidden="true" className="text-2xl font-semibold leading-none">{on ? "−" : "+"}</span>
                      <span className="font-display text-xl font-semibold leading-snug sm:text-2xl">
                        {item.name}
                        {item.note && <span className="mt-1 block font-sans text-base font-normal">{item.note}</span>}
                      </span>
                      <span className="whitespace-nowrap font-semibold">{item.price}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      <aside className="lg:sticky lg:top-28" aria-label="Your visit">
        <div className="docket bg-paper px-7 pt-8">
          <h2 className="text-mid">Your visit</h2>
          {picked.length === 0 ? (
            <p className="mt-4">Tap a service to add it here.</p>
          ) : (
            <ul className="mt-4 space-y-2">
              {picked.map((name) => (
                <li key={name} className="flex justify-between gap-6 text-base">
                  <span>{name}</span>
                  <span className="whitespace-nowrap">{priceOf(name)}</span>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-6 flex items-baseline justify-between border-t-2 border-dashed border-ink pt-4" aria-live="polite">
            <span className="font-semibold">Total</span>
            <span className="font-display text-4xl font-semibold">{totalText}</span>
          </p>
          <p className="mt-3 text-base">A guide only. Longer or thicker hair can cost more, and your stylist confirms the price before starting.</p>
          <Link href={href} className="btn-ink mt-6 w-full hover:!bg-tint">{picked.length ? "Request this visit" : "Request an appointment"}</Link>
        </div>
      </aside>

      {/* On a phone the docket is far below the list, so the total follows along. */}
      {picked.length > 0 && (
        <Link href={href} className="fixed inset-x-3 bottom-3 z-30 flex items-center justify-between rounded-full bg-paper px-6 py-4 font-semibold text-ink shadow-[0_6px_24px_rgb(0_0_0/0.28)] lg:hidden">
          <span>{picked.length} {picked.length === 1 ? "service" : "services"}, {totalText}</span>
          <span className="underline decoration-2 underline-offset-4">Request</span>
        </Link>
      )}
    </div>
  );
}
