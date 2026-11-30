import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          dark: "#0A0A0C",
          light: "#F8FAFC",
        },
        card: {
          dark: "#121216",
          darkElevated: "#18181F",
          light: "#FFFFFF",
          lightElevated: "#F1F5F9",
        },
        border: {
          dark: "rgba(255, 255, 255, 0.08)",
          darkHover: "rgba(255, 255, 255, 0.16)",
          light: "rgba(0, 0, 0, 0.08)",
          lightHover: "rgba(0, 0, 0, 0.16)",
        },
        accent: {
          DEFAULT: "#38BDF8", // electric cyan/blue
          hover: "#0284C7",
          muted: "rgba(56, 189, 248, 0.12)",
          emerald: "#10B981",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      boxShadow: {
        subtle: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
        card: "0 4px 20px -2px rgba(0, 0, 0, 0.25)",
      },
    },
  },
  plugins: [],
};
export default config;
