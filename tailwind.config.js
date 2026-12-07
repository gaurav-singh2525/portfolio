/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#08090B",
        surface: "#0F1114",
        "surface-alt": "#14171B",
        "surface-hover": "#191D22",
        border: "#1F2329",
        "border-strong": "#2C3139",
        "text-primary": "#ECEEF1",
        "text-secondary": "#A3A9B3",
        "text-tertiary": "#6E7581",
        accent: {
          DEFAULT: "#3DDC97",
          hover: "#5FE6AC",
          muted: "rgba(61, 220, 151, 0.12)",
          border: "rgba(61, 220, 151, 0.28)",
        },
        merged: "#A78BFA",
        pending: "#F5B544",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "0 1px 0 rgba(255,255,255,0.03) inset, 0 1px 2px rgba(0,0,0,0.4)",
        glow: "0 0 0 1px rgba(61,220,151,0.25), 0 8px 40px -12px rgba(61,220,151,0.35)",
        "card-lg": "0 24px 60px -20px rgba(0,0,0,0.7)",
      },
      borderRadius: {
        card: "14px",
        button: "10px",
        badge: "6px",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        pulseDot: {
          "0%": { boxShadow: "0 0 0 0 rgba(61,220,151,0.55)" },
          "70%": { boxShadow: "0 0 0 8px rgba(61,220,151,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(61,220,151,0)" },
        },
      },
      animation: {
        blink: "blink 1.1s step-end infinite",
        "pulse-dot": "pulseDot 2s ease-out infinite",
      },
    },
  },
  plugins: [],
};
