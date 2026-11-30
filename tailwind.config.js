/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#14532D',
          900: '#0f3f22',
          950: '#072413',
        },
        saffron: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#F59E0B',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        chili: {
          500: '#ef4444',
          600: '#DC2626',
          700: '#b91c1c',
        },
        cream: {
          50: '#FFFBF5',
          100: '#FFF3E0',
          200: '#fde8c8',
          300: '#f5d5a7',
        },
      },
      borderRadius: {
        card: '16px',
        pill: '9999px',
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(20, 83, 45, 0.06), 0 2px 6px -1px rgba(245, 158, 11, 0.04)',
        'elevated': '0 12px 32px -4px rgba(20, 83, 45, 0.10), 0 4px 12px -2px rgba(245, 158, 11, 0.06)',
      },
    },
  },
  plugins: [],
};
