/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F8FAFC',
        surface: '#FFFFFF',
        border: '#E2E8F0',
        ink: '#0F172A',
        muted: '#475569',
        brand: {
          DEFAULT: '#0F766E',
          hover: '#115E59',
          fg: '#FFFFFF',
        },
        status: {
          waiting: {
            bg: '#EFF6FF',
            text: '#1D4ED8',
          },
          called: {
            bg: '#ECFDF5',
            text: '#047857',
          },
          priority: {
            bg: '#FFFBEB',
            text: '#B45309',
          },
        },
        danger: '#B91C1C',
        stepnum: '#CBD5E1',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        control: '10px',
        card: '16px',
        chip: '6px',
      },
      boxShadow: {
        surface: '0 1px 2px rgba(15,23,42,.04), 0 12px 32px -12px rgba(15,23,42,.10)',
      },
    },
  },
  plugins: [],
};
