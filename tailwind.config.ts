import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#070A12",
        night: "#0B1020",
        aurora: "#83F7CE",
        coral: "#FF9E82",
        lilac: "#B7A8FF",
        gold: "#F5D58C",
        mist: "#D9FFF2",
      },
      fontFamily: {
        display: ["Georgia", "Cambria", "Times New Roman", "serif"],
        body: ["Avenir Next", "Segoe UI", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 80px rgba(131, 247, 206, 0.18)",
        card: "0 24px 80px rgba(0, 0, 0, 0.35)",
      },
      backgroundImage: {
        mesh: "radial-gradient(circle at 20% 20%, rgba(131,247,206,.18), transparent 28%), radial-gradient(circle at 80% 0%, rgba(183,168,255,.2), transparent 30%), radial-gradient(circle at 70% 80%, rgba(255,158,130,.14), transparent 32%)",
      },
    },
  },
  plugins: [],
};

export default config;
