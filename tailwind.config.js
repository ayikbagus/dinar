/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // 4 base tokens (docs/DESIGN.md)
        bg: '#181416',
        surface: '#251E21',
        accent: '#F497B6',
        text: '#F5ECEF',

        // 8 derived tokens (docs/DESIGN.md)
        'on-accent': '#591733',
        'text-muted': '#D7C1C6',
        'surface-deep': '#1F1A1C',
        'surface-raised': '#2D2428',
        'border-muted': '#524347',
        'accent-soft': '#FFBCD0',
        'accent-deep': '#65394E',
        'border-soft': 'rgba(244, 151, 182, 0.20)',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Literata"', 'Georgia', 'serif'],
        ui: ['"Manrope"', 'system-ui', 'sans-serif'],
      },
      spacing: {
        'space-xs': '0.25rem',
        'space-sm': '0.5rem',
        'space-md': '1rem',
        'space-lg': '1.5rem',
        'space-xl': '2.5rem',
        'space-2xl': '4rem',
      },
      boxShadow: {
        card: '0 16px 36px -8px rgba(24, 20, 22, 0.65)',
        glow: '0 4px 20px rgba(244, 151, 182, 0.35)',
        'glow-soft': '0 0 20px rgba(244, 151, 182, 0.35)',
      },
    },
  },
  plugins: [],
}
