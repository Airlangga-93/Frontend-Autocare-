/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // <--- Baris ini WAJIB ada dan benar
  ],
  safelist: [
    "bg-[#05070a]",
    "bg-[#050810]",
    "bg-slate-950",
    "bg-slate-900",
    "bg-gray-50",
    {
      pattern: /bg-(slate|gray|blue|indigo|purple|cyan)-(.*)/,
    },
    "bg-red-900/20",
    "bg-blue-600/10",
    "bg-white/5",
    "bg-black/50",
    "bg-blue-500/5",
    "bg-gradient-to-(r|b|br)",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
