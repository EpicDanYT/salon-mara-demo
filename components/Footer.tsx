import Link from "next/link";
import { site, nav } from "@/content/site";

export default function Footer() {
  return (
    <footer className="edge overflow-hidden bg-ink pb-8 pt-16 text-tint">
      <div className="flex flex-wrap justify-between gap-10 border-t-2 border-tint pt-6">
        <address className="not-italic">{site.address.street}<br />{site.address.suburb}</address>
        <p>
          <a href={`tel:${site.phoneE164}`} className="hover:underline">{site.phoneDisplay}</a><br />
          <a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a>
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {nav.map((l) => <Link key={l.href} href={l.href} className="hover:underline">{l.label}</Link>)}
          <a href={site.instagram} className="hover:underline">Instagram</a>
        </nav>
      </div>
      <p aria-hidden="true" className="mt-14 whitespace-nowrap font-display text-[17.5vw] font-semibold leading-[0.85] tracking-[-0.05em]">{site.name}</p>
      <p className="mt-8 text-base">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  );
}
