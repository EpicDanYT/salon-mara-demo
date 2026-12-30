import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import Hours from "@/components/Hours";
import Shopfront from "@/components/Shopfront";

export const metadata: Metadata = {
  title: "Visit",
  description: `Salon Mara is on ${site.address.street}, ${site.address.suburb}. Opening hours, parking and transport.`,
};

const ways = [
  ["Train", "Four minutes walk from Newtown station."],
  ["Bus", "The 422, 423, 426 and 428 all stop on King Street."],
  ["Car", "Metered parking on King Street, and free two-hour parking on the side streets."],
];

export default function Visit() {
  return (
    <main id="main">
      <section className="grid items-center lg:grid-cols-2">
        <div className="edge order-2 py-14 lg:order-1">
          <h1 className="text-giant">Look for the sign.</h1>
          <address className="mt-8 text-xl not-italic">{site.address.street}, {site.address.suburb}</address>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={site.mapsLink} className="btn-ink">Get directions</a>
            <a href={`tel:${site.phoneE164}`} className="btn-line">{site.phoneDisplay}</a>
          </div>
        </div>
        <Shopfront className="order-1 lg:order-2" />
      </section>

      <section className="bg-ink text-tint">
        <div className="edge grid gap-14 py-20 lg:grid-cols-2 lg:gap-24">
          <div>
            <h2 className="text-big">Open</h2>
            <Hours className="mt-8 text-xl" />
          </div>
          <div>
            <h2 className="text-big">Getting here</h2>
            <dl className="mt-8 space-y-6 text-xl">
              {ways.map(([how, text]) => (
                <div key={how} className="grid grid-cols-[4.5rem_1fr] gap-4">
                  <dt className="font-display font-semibold">{how}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <iframe
        title={`Map of ${site.address.street}, ${site.address.suburb}`}
        className="block h-[28rem] w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src={`https://www.google.com/maps?q=${encodeURIComponent(`${site.address.street}, ${site.address.suburb}`)}&output=embed`}
      />
      <section className="edge flex flex-wrap items-center justify-between gap-8 py-16">
        <h2 className="text-big">See you soon.</h2>
        <Link href="/book/" className="btn-ink">Request an appointment</Link>
      </section>
    </main>
  );
}
