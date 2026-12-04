/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: 'var(--bg-void)',
        charcoal: 'var(--bg-charcoal)',
        bone: 'var(--text-bone)',
        amber: {
          projector: 'var(--accent-amber)',
        },
        teal: {
          anamorphic: 'var(--accent-teal)',
        },
        ember: {
          highlight: 'var(--accent-ember)',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', '"Times New Roman"', 'serif'],
        sans: ['"Manrope"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      letterSpacing: {
        cinema: '0.28em',
        credits: '0.18em',
      },
    },
  },
  plugins: [],
};
