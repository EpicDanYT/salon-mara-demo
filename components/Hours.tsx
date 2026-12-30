import { site } from "@/content/site";

export default function Hours({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <dl>
        {site.hours.map((h) => (
          <div key={h.day} className="flex justify-between gap-6 border-b border-current py-2">
            <dt>{h.day}</dt>
            <dd>{h.open} – {h.close}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3">{site.closedNote}</p>
    </div>
  );
}
