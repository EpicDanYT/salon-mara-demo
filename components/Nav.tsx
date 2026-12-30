"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site, nav } from "@/content/site";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-tint transition-colors duration-[600ms]">
      <div className="edge flex h-20 items-center justify-between">
        <Link href="/" onClick={() => setOpen(false)} className="font-display text-3xl font-semibold tracking-tight">
          {site.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {nav.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`text-base font-semibold decoration-2 underline-offset-8 ${active ? "underline" : "hover:underline"}`}
              >
                {l.label}
              </Link>
            );
          })}
          <Link href="/book/" className="btn-ink !py-3">Request an appointment</Link>
        </nav>

        <button
          className="p-2 text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t-2 border-ink md:hidden">
          <div className="edge flex flex-col py-3">
            {nav.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2 font-display text-4xl font-semibold">
                {l.label}
              </Link>
            ))}
            <Link href="/book/" onClick={() => setOpen(false)} className="btn-ink my-4 self-start">Request an appointment</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
