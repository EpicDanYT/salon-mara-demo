import type { Config } from "tailwindcss";

// The whole site is two colours, tint and ink. Both change with the chosen hair
// shade: see the [data-shade] rules in app/globals.css.
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        tint: "rgb(var(--tint) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        paint: "rgb(var(--paint) / <alpha-value>)",
        paper: "#FFFDFB",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        giant: ["clamp(4.25rem, 10.4vw, 11rem)", { lineHeight: "0.86", letterSpacing: "-0.045em" }],
        big: ["clamp(2.9rem, 6.6vw, 6.75rem)", { lineHeight: "0.94", letterSpacing: "-0.035em" }],
        mid: ["clamp(1.75rem, 3vw, 2.75rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
      },
    },
  },
  plugins: [],
} satisfies Config;
