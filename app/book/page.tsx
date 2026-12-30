import type { Metadata } from "next";
import { site } from "@/content/site";
import BookingForm from "@/components/BookingForm";
import Hours from "@/components/Hours";

export const metadata: Metadata = {
  title: "Request an appointment",
  description: "Ask for a haircut, colour or treatment at Salon Mara in Newtown. The salon replies within one business day to agree a time.",
};

export default function Book() {
  return (
    <main id="main">
      <section className="edge py-14 sm:py-20">
        <h1 className="max-w-6xl text-giant">Tell us what you want.</h1>
        <p className="mt-8 max-w-xl text-xl">
          Choose a service, a day and a rough time. The salon replies within one business day to agree the exact time with you.
        </p>
      </section>
      <section className="grid bg-paper lg:grid-cols-[1.6fr_1fr]">
        <div className="edge py-14 sm:py-20"><BookingForm /></div>
        <aside className="edge space-y-12 bg-ink py-14 text-tint sm:py-20">
          <div>
            <h2 className="text-mid">Open</h2>
            <Hours className="mt-4" />
          </div>
          <div>
            <h2 className="text-mid">Colour</h2>
            <p className="mt-3">You need a patch test 48 hours before. If it is your first visit, say so in your request.</p>
          </div>
          <div>
            <h2 className="text-mid">Changing your mind</h2>
            <p className="mt-3">Please give at least 24 hours notice. Later than that may cost 50% of the service.</p>
          </div>
          <div>
            <h2 className="text-mid">Rather call?</h2>
            <a href={`tel:${site.phoneE164}`} className="link mt-3 inline-block text-xl">{site.phoneDisplay}</a>
          </div>
        </aside>
      </section>
    </main>
  );
}
