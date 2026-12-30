"use client";

import { useEffect, useState } from "react";
import { site, pricing } from "@/content/site";

type Status = "idle" | "sending" | "sent" | "error";

const days = ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const times = ["Morning (9am – 11am)", "Midday (11am – 2pm)", "Afternoon (2pm – 6pm)", "Thursday evening (6pm – 8pm)"];

const field = "w-full border-2 border-ink bg-white px-4 py-3.5 text-ink placeholder:text-ink/70 focus:outline-none focus:ring-4 focus:ring-tint";
const label = "block font-semibold mb-2";
const choice = (on: boolean) =>
  `rounded-full border-2 border-ink px-5 py-2.5 text-left text-base font-semibold transition-colors ${on ? "bg-ink text-tint" : "bg-white hover:bg-tint"}`;

export default function BookingForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [picked, setPicked] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [selectedDay, setSelectedDay] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const selectedService = picked.join(", ");
  const toggle = (name: string) => setPicked((p) => (p.includes(name) ? p.filter((n) => n !== name) : [...p, name]));

  // The home page and price list pass on what was picked there.
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const known = pricing.flatMap((g) => g.items.map((i) => i.name));
    setPicked((query.get("s") ?? "").split("~").filter((n) => known.includes(n)));
    const shade = query.get("shade");
    if (shade) setNotes(`I like the look of ${shade.slice(0, 20)}.`);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (!site.formAccessKey) {
      const body = `Appointment request\n\nService: ${selectedService}\nPreferred day: ${selectedDay}\nPreferred time: ${selectedTime}\nName: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email}\nNotes: ${data.notes || "None"}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Appointment request: " + selectedService)}&body=${encodeURIComponent(body)}`;
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: site.formAccessKey,
          subject: `Appointment request: ${selectedService}`,
          service: selectedService,
          preferred_day: selectedDay,
          preferred_time: selectedTime,
          ...data,
        }),
      });
      setStatus(res.ok ? "sent" : "error");
      if (res.ok) form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status">
        <h2 className="text-big">Request received.</h2>
        <p className="mt-6 max-w-lg text-xl">
          The salon will reply within one business day to agree a time. If it is urgent, call {site.phoneDisplay}.
        </p>
        <p className="mt-5 max-w-lg font-semibold">This is a demo, so your message went to Voltion and no appointment was made.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-14">
      {/* Service selector */}
      <fieldset>
        <legend className="font-display text-mid font-semibold">What are you after?</legend>
        <p className="mt-2">Pick as many as you like.</p>
        <div className="mt-6 space-y-6">
          {pricing.map((group) => (
            <div key={group.title}>
              <p className={label}>{group.title}</p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <button key={item.name} type="button" aria-pressed={picked.includes(item.name)} onClick={() => toggle(item.name)} className={choice(picked.includes(item.name))}>
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <input type="hidden" name="service" value={selectedService} />
      </fieldset>

      {/* Day and time */}
      <fieldset>
        <legend className="font-display text-mid font-semibold">When suits you?</legend>
        <div className="mt-5 flex flex-wrap gap-2">
          {days.map((day) => (
            <button key={day} type="button" aria-pressed={selectedDay === day} onClick={() => setSelectedDay(day)} className={choice(selectedDay === day)}>{day}</button>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {times.map((time) => (
            <button key={time} type="button" aria-pressed={selectedTime === time} onClick={() => setSelectedTime(time)} className={choice(selectedTime === time)}>{time}</button>
          ))}
        </div>
        <input type="hidden" name="preferred_day" value={selectedDay} />
        <input type="hidden" name="preferred_time" value={selectedTime} />
      </fieldset>

      {/* Contact details */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Your name</label>
          <input id="name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="phone" className={label}>Phone</label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="email" className={label}>Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="notes" className={label}>Anything we should know? <span className="font-normal">(optional)</span></label>
          <textarea
            id="notes"
            name="notes"
            rows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Hair history, allergies, what you've been wanting to try, or anything else."
            className={field}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-5 pt-2">
        <button
          type="submit"
          disabled={status === "sending" || !selectedService || !selectedDay || !selectedTime}
          className="btn-ink hover:!bg-tint disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === "sending" ? "Sending…" : "Send request"}
        </button>
        {(!picked.length || !selectedDay || !selectedTime) && <p>Choose a service, a day and a time first.</p>}
        <p>
          Or call <a href={`tel:${site.phoneE164}`} className="link">{site.phoneDisplay}</a>
        </p>
      </div>

      {status === "error" && (
        <p className="font-semibold text-red-700">
          Something went wrong. Email {site.email} directly and we will get back to you.
        </p>
      )}
    </form>
  );
}
