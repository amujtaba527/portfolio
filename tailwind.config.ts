import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
        display: ['"Lexend Mega"', 'sans-serif'],
      },
      colors: {
        'neo-bg': '#FFFDF5', // Cream
        'neo-text': '#050505', // Near Black
        'neo-white': '#FFFFFF',
        'neo-yellow': '#FFDE59',
        'neo-pink': '#FF66C4',
        'neo-blue': '#5CE1E6',
        'neo-green': '#7ED957',
        'neo-purple': '#C084FC',
        'neo-orange': '#FF914D',
      },
      boxShadow: {
        'neo': '4px 4px 0px 0px #000000',
        'neo-lg': '8px 8px 0px 0px #000000',
        'neo-xl': '12px 12px 0px 0px #000000',
        'neo-sm': '2px 2px 0px 0px #000000',
        'neo-inset': 'inset 4px 4px 0px 0px #000000',
      },
      borderWidth: {
        '3': '3px',
        '4': '4px',
      },
      animation: {
        'marquee': 'marquee 45s linear infinite',
        'spin-slow': 'spin 12s linear infinite',
        'bounce-subtle': 'bounce 2s infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        }
      }
    },
  },
  plugins: [],
};
export default config;