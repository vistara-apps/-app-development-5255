/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(217, 91%, 60%)",
        accent: "hsl(165, 74%, 49%)",
        surface: "hsl(0, 0%, 100%)",
        background: "hsl(220, 24%, 98%)",
        border: "hsl(220, 13%, 88%)",
        textPrimary: "hsl(220, 13%, 18%)",
        textSecondary: "hsl(220, 13%, 38%)",
        dark: {
          surface: "hsl(220, 13%, 8%)",
          background: "hsl(220, 24%, 4%)",
          border: "hsl(220, 13%, 18%)",
          textPrimary: "hsl(220, 13%, 98%)",
          textSecondary: "hsl(220, 13%, 78%)",
        }
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
      },
      boxShadow: {
        card: '0 4px 12px hsla(220, 13%, 18%, 0.08)',
        modal: '0 16px 32px hsla(220, 13%, 18%, 0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)',
        'slide-up': 'slideUp 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}