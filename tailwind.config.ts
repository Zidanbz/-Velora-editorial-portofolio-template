import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "var(--background)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        stroke: "var(--stroke)",
        accent: "var(--accent)",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      boxShadow: {
        card: "0 18px 35px -18px rgba(0,0,0,0.18)",
      },
      letterSpacing: {
        wideish: "0.08em",
      },
    },
  },
  plugins: [],
} satisfies Config;
