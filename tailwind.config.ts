import type { Config } from "tailwindcss";

const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "clamp(18px, 4vw, 56px)",
      screens: { "2xl": "1320px" },
    },
    extend: {
      colors: {
        bg: v("bg"),
        surface: v("surface"),
        surface2: v("surface2"),
        line: v("line"),
        ink: v("ink"),
        muted: v("muted"),
        subtle: v("subtle"),
        brand: v("brand"),
        onbrand: v("onbrand"),
        accent: v("accent"),
        soft: v("soft"),
        lime: v("lime"),
        violet: v("violet"),
        lilac: v("lilac"),
      },
      // Same reading sizes as the original site: 15px body, 14px controls, 16-18px leads.
      fontSize: { base: ["14px", "1.5"], lg: ["16px", "1.55"], xl: ["18px", "1.55"] },
      fontFamily: {
        sans: ["var(--font-sans)", "Arial", "sans-serif"],
        label: ["var(--font-label)", "var(--font-sans)", "sans-serif"],
        display: ["var(--font-sans)", "Arial", "sans-serif"],
        // The animated demos label things with `font-mono`; it resolves to the site font.
        mono: ["var(--font-sans)", "Arial", "sans-serif"],
      },
      borderRadius: { sm: "6px", DEFAULT: "8px", md: "10px", lg: "14px", xl: "18px", "2xl": "22px", "3xl": "28px", "4xl": "34px" },
      boxShadow: { card: "0 24px 60px -30px rgb(var(--ink) / .35)" },
    },
  },
  plugins: [],
};
export default config;
