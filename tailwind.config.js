/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#01A3A4',
        primaryHover: '#018C8D',
        accent: '#227093',
        accentHover: '#1a5872',
        dark: '#0F172A',
        surface: '#FFFFFF',
        background: '#F1F5F9',
        sidebar: '#0F172A',
        card: '#FFFFFF',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,23,42,0.04), 0 4px 16px rgba(15,23,42,0.06)',
        'card-hover': '0 8px 24px rgba(15,23,42,0.10), 0 2px 8px rgba(15,23,42,0.06)',
        'card-raised': '0 12px 32px rgba(15,23,42,0.12), 0 4px 12px rgba(15,23,42,0.08)',
        'sidebar': '4px 0 24px rgba(15,23,42,0.18)',
        'topbar': '0 2px 12px rgba(15,23,42,0.07)',
        'modal': '0 20px 60px rgba(15,23,42,0.18), 0 8px 24px rgba(15,23,42,0.10)',
        'badge': '0 1px 4px rgba(15,23,42,0.08)',
        'btn': '0 2px 8px rgba(1,163,164,0.25)',
        'input': '0 1px 3px rgba(15,23,42,0.04)',
        'kanban': '0 2px 8px rgba(15,23,42,0.06), 0 1px 2px rgba(15,23,42,0.04)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
