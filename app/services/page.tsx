import type { Metadata } from "next";
import PriceList from "@/components/PriceList";

export const metadata: Metadata = {
  title: "Services and pricing",
  description: "Cutting, colour, balayage, treatments and styling at Salon Mara in Newtown. Full price list.",
};

const before = [
  "Colour needs a patch test at least 48 hours before. New to us? Call to arrange one.",
  "Arrive with dry, brushed hair unless your service includes a wash.",
  "Cancelling with less than 24 hours notice may cost 50% of the service.",
];

export default function Services() {
  return (
    <main id="main">
      <section className="edge pb-14 pt-14 sm:pb-20 sm:pt-20">
        <h1 className="max-w-6xl text-giant">Add up your visit.</h1>
        <p className="mt-8 max-w-xl text-xl">Every service and what it costs. Tap the ones you want and the total adds itself.</p>
      </section>
      <section className="edge pb-20 sm:pb-28"><PriceList /></section>
      <section className="edge bg-ink py-20 text-tint">
        <h2 className="text-big">Before you come in</h2>
        <ul className="mt-10 grid gap-8 text-xl md:grid-cols-3">
          {before.map((b) => <li key={b} className="border-t-2 border-tint pt-4">{b}</li>)}
        </ul>
      </section>
    </main>
  );
}
