import { useEffect, useState } from "react";
import { shades } from "@/content/site";

/** The chosen hair shade. It lives on <html data-shade>, so it lasts between pages. */
export function useShade() {
  const [id, setId] = useState(shades[0].id);

  useEffect(() => {
    const read = () => setId(document.documentElement.dataset.shade ?? shades[0].id);
    read();
    window.addEventListener("shade", read);
    return () => window.removeEventListener("shade", read);
  }, []);

  function pick(next: string) {
    document.documentElement.dataset.shade = next;
    window.dispatchEvent(new Event("shade"));
  }

  return [id, pick] as const;
}
