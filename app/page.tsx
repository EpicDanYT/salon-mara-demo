import Link from "next/link";
import { site, highlights, gallery, photos, priceOf } from "@/content/site";
import Photo from "@/components/Photo";
import ShadeHero from "@/components/ShadeHero";
import Shopfront from "@/components/Shopfront";

const popular = ["Women's cut and finish", "Men's cut", "Balayage", "Blow dry"];

export default function Home() {
  return (
    <main id="main">
      <ShadeHero />

      {/* Work: every photo says what it is and what it costs */}
      <section>
        <h2 className="sr-only">Our work and prices</h2>
        <ul className="grid grid-cols-2 lg:h-[56rem] lg:grid-cols-12 lg:grid-rows-2">
          {gallery.map((g) => (
            <li key={g.src} className={`relative ${g.area}`}>
              <Photo src={g.src} alt={g.alt} className="absolute inset-0 h-full w-full" />
              <p className="absolute bottom-0 left-0 bg-tint px-4 py-2.5 text-sm font-semibold leading-snug sm:text-base">
                {g.label}
                <span className="block font-normal">{priceOf(g.service)}</span>
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* How a visit works */}
      <section className="bg-ink text-tint">
        <div className="grid lg:grid-cols-[1.25fr_1fr]">
          <div className="edge py-20 sm:py-28">
            <h2 className="text-big">Same stylist, start to finish.</h2>
            <p className="mt-7 max-w-xl text-xl">{highlights[0].body}</p>
            <div className="mt-14 grid gap-10 sm:grid-cols-2">
              {highlights.slice(1).map((h) => (
                <div key={h.title}>
                  <h3 className="text-2xl">{h.title}</h3>
                  <p className="mt-3">{h.body}</p>
                </div>
              ))}
            </div>
          </div>
          <Photo {...photos.stylist} position="70% 50%" className="min-h-[24rem]" />
        </div>
      </section>

      {/* Prices */}
      <section className="edge bg-paper py-20 sm:py-28">
        <h2 className="max-w-4xl text-big">Know the price before you sit down.</h2>
        <ul className="mt-12 border-t-2 border-ink">
          {popular.map((name) => (
            <li key={name} className="flex flex-wrap items-baseline justify-between gap-x-8 border-b-2 border-ink py-5 font-display text-mid font-semibold">
              <span>{name}</span>
              <span>{priceOf(name)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
          <Link href="/services/" className="btn-ink hover:!bg-tint">Add up your visit</Link>
          <p className="max-w-md">Tap what you want on the price list and see the total.</p>
        </div>
      </section>

      {/* Visit */}
      <section className="grid items-center lg:grid-cols-2">
        <Shopfront />
        <div className="edge py-16 lg:py-10 lg:pl-16">
          <h2 className="text-big">Come and sit down.</h2>
          <p className="mt-6 max-w-md text-xl">
            {site.address.street}, {site.address.suburb}. Open Tuesday to Saturday, and until 8pm on Thursdays.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/book/" className="btn-ink">Request an appointment</Link>
            <a href={`tel:${site.phoneE164}`} className="btn-line">{site.phoneDisplay}</a>
          </div>
        </div>
      </section>
    </main>
  );
}
