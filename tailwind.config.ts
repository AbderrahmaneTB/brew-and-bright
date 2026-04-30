import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F6EBDA",
        accent: "#FFBF6A",
        brown: "#795039",
      },
      fontFamily: {
        satoshi: ["Satoshi", "system-ui", "sans-serif"],
        caveat: ["Caveat", "cursive"],
      },
    },
  },
  plugins: [],
};

export default config;
