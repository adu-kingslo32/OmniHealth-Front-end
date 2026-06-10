/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        teal: {
          DEFAULT: "#0a9396",
          dark:    "#005f73",
          light:   "#94d2bd",
          pale:    "#e9f5f5",
        },
        navy:     "#001219",
        accent: {
          DEFAULT: "#ee9b00",
          light:   "#fff4d6",
        },
        offwhite:  "#f8fafa",
        textmuted: "#7a9ea5",
        textsec:   "#3d6b74",
      },
      fontFamily: {
        display: ['"Clash Display"', "sans-serif"],
        body:    ['"Instrument Sans"', "sans-serif"],
      },
      boxShadow: {
        card:      "0 4px 24px rgba(0,95,115,0.10)",
        "card-lg": "0 16px 48px rgba(0,95,115,0.18)",
      },
      keyframes: {
        pulse2: {
          "0%,100%": { opacity: "1", transform: "scale(1)" },
          "50%":     { opacity: "0.5", transform: "scale(1.4)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(28px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        bounce2: {
          "0%,100%": { transform: "translateY(0)" },
          "50%":     { transform: "translateY(6px)" },
        },
      },
      animation: {
        pulse2:  "pulse2 2s infinite",
        fadeUp1: "fadeUp 0.7s ease 0.1s both",
        fadeUp2: "fadeUp 0.7s ease 0.22s both",
        fadeUp3: "fadeUp 0.7s ease 0.34s both",
        fadeUp4: "fadeUp 0.7s ease 0.46s both",
        fadeUp5: "fadeUp 0.7s ease 0.58s both",
        bounce2: "bounce2 1.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
