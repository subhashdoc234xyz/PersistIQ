/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'obsidian-dark': '#0A0F1E',
        'obsidian-mid': '#121929',
        'obsidian-blue': '#1B3A6B',
        'obsidian-accent': '#2563EB',
        'glass-white': 'rgba(255,255,255,0.06)',
        'glass-border': 'rgba(255,255,255,0.12)',
        'text-primary': '#F0F4FF',
        'text-secondary': '#94A3B8',
        'text-muted': '#475569',
        'success': '#10B981',
        'warning': '#F59E0B',
        'error': '#EF4444',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
