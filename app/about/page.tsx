import type { Metadata } from "next";
import Link from "next/link";
import { site, about, photos } from "@/content/site";
import Photo from "@/components/Photo";

export const metadata: Metadata = {
  title: "About",
  description: `${site.stylist} has been cutting and colouring for fifteen years. Salon Mara is a small studio in ${site.suburb}.`,
};

export default function About() {
  return (
    <main id="main">
      <section className="grid lg:grid-cols-[1fr_1.15fr]">
        <Photo {...photos.portrait} priority className="aspect-[4/5] lg:aspect-auto lg:min-h-[calc(100svh-7.5rem)]" />
        <div className="edge flex flex-col justify-center py-14 lg:pl-16">
          <h1 className="text-big">{about.heading}</h1>
          <p className="mt-8 max-w-xl text-xl">{about.paragraphs[0]}</p>
          <ul className="mt-10 max-w-xl border-t-2 border-ink">
            {about.credentials.map((c) => <li key={c} className="border-b-2 border-ink py-3.5 font-semibold">{c}</li>)}
          </ul>
        </div>
      </section>

      <section className="bg-ink text-tint">
        <Photo {...photos.interior} position="50% 60%" className="aspect-[4/3] sm:aspect-[21/9]" />
        <div className="edge grid gap-10 py-20 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <h2 className="text-big">Small on purpose.</h2>
          <div className="space-y-5 text-xl">
            {about.paragraphs.slice(1).map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            <Link href="/book/" className="btn-tint !mt-9">Request an appointment</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
