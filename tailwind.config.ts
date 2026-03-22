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
        background: "#0D1117",
        "background-secondary": "#111827",
        foreground: "#FFFFFF",
        "foreground-muted": "#9CA3AF",
        primary: "#6366F1",
        "primary-hover": "#818CF8",
        accent: "#8B5CF6",
        border: "#1F2937",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
