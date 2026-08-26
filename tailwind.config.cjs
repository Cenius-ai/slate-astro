/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        accent: {
          50: 'oklch(0.95 0.02 262)',
          100: 'oklch(0.90 0.04 262)',
          200: 'oklch(0.82 0.07 262)',
          300: 'oklch(0.74 0.10 262)',
          400: 'oklch(0.66 0.13 262)',
          500: 'oklch(0.58 0.16 262)',
          600: 'oklch(0.50 0.16 262)',
          700: 'oklch(0.42 0.14 262)',
          800: 'oklch(0.34 0.12 262)',
          900: 'oklch(0.26 0.08 262)',
        },
        surface: {
          DEFAULT: 'oklch(0.98 0.005 260)',
          alt: 'oklch(0.96 0.008 260)',
          hover: 'oklch(0.93 0.012 260)',
        },
        fg: {
          DEFAULT: 'oklch(0.22 0.02 260)',
          muted: 'oklch(0.45 0.02 260)',
          subtle: 'oklch(0.60 0.02 260)',
        },
        border: {
          DEFAULT: 'oklch(0.88 0.01 260)',
          strong: 'oklch(0.78 0.02 260)',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '0.75rem',
      },
      maxWidth: {
        content: '72rem',
        prose: '65ch',
      },
    },
  },
  plugins: [],
};
