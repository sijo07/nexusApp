/** @type {import('tailwindcss').Config} */
module.exports = {

  content: [
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    container: {
      center: true,
    },
    screens: {
      'sm': '640px',
      // => @media (min-width: 640px) { ... }

      'md': '768px',
      // => @media (min-width: 768px) { ... }

      'lg': '1024px',
      // => @media (min-width: 1024px) { ... }

      'xl': '1280px',
      // => @media (min-width: 1280px) { ... }

      '2xl': '1536px',
    },
    extend: {
      colors: {
        primary: "#09090b", // Zinc 950
        secondary: "#18181b", // Zinc 900
        tertiary: "#27272a", // Zinc 800
        accent: "#6366f1", // Indigo 500
        "accent-glow": "#818cf8", // Indigo 400
        surface: "rgba(255, 255, 255, 0.03)",
        "surface-highlight": "rgba(255, 255, 255, 0.08)",
      },
      fontFamily: {
        inter: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-orbitron)", "sans-serif"], // Keeping Orbitron for headers but using it more sparingly
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-modern': "linear-gradient(to bottom right, #09090b, #18181b)",
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
