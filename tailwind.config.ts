import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          bg: '#0F1115',
          secondary: '#171A21',
        },
        brand: {
          purple: '#3A00F4',
          cyan: '#00E3FF',
          secondary: '#7F39FB',
        },
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #3A00F4 0%, #00E3FF 100%)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;

