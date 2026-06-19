/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",

  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },

      colors: {
        surface: {
          DEFAULT: "var(--color-bg)",
          secondary: "var(--color-bg-secondary)",
          card: "var(--color-card)",
          border: "var(--color-border)",
        },

        content: {
          DEFAULT: "var(--color-text)",
          muted: "var(--color-text-secondary)",
        },

        accent: {
          DEFAULT: "rgb(var(--color-accent-rgb) / <alpha-value>)",
          hover: "var(--color-accent-hover)",
          sage: "rgb(var(--color-accent-sage-rgb) / <alpha-value>)",
          "sage-hover": "var(--color-accent-sage-hover)",
        },

        status: {
          success: "#5A7A52",
          warning: "#B8860B",
          error: "#A05252",
        },
      },

      borderRadius: {
        premium: "12px",
        "premium-lg": "16px",
      },

      boxShadow: {
        soft: "var(--shadow-soft)",
        "soft-md": "var(--shadow-md)",
        "soft-lg": "var(--shadow-lg)",
        card: "var(--shadow-card)",
        glow: "var(--shadow-glow)",
      },

      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },

        slideUp: {
          "0%": {
            opacity: "0",
            transform: "translateY(12px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },

        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },

      animation: {
        "fade-in": "fadeIn 0.35s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
        shimmer: "shimmer 1.8s infinite",
      },
    },
  },

  plugins: [],
};