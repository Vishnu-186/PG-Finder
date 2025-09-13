/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef3fb',
          100: '#d5e0f5',
          200: '#b0c4eb',
          300: '#819fde',
          400: '#5d7bd0',
          500: '#4359c0',
          600: '#1E3A8A', // Deep blue primary
          700: '#1a3278',
          800: '#162960',
          900: '#10214c',
        },
        secondary: {
          50: '#fef2f2',
          100: '#fde3e3',
          200: '#fcc8c8',
          300: '#faa2a1',
          400: '#F97066', // Coral accent
          500: '#f14b45',
          600: '#e22d26',
          700: '#be1e18',
          800: '#9c1c17',
          900: '#7f1b17',
        },
        success: {
          500: '#10b981',
          600: '#059669',
        },
        warning: {
          500: '#f59e0b',
          600: '#d97706',
        },
        error: {
          500: '#ef4444',
          600: '#dc2626',
        },
      },
      fontFamily: {
        sans: [
          '"SF Pro Display"',
          '"SF Pro Text"',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      spacing: {
        '128': '32rem',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
      },
    },
  },
  plugins: [],
};