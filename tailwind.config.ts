import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    fontFamily: {
      heading: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      body: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
    },
    extend: {
      colors: {
        paper: {
          DEFAULT: "#F9F7F3",
          proof: "#F4F1EA",
          line: "#E3DFD7",
          card: "#E5E2DC",
        },
        ink: {
          DEFAULT: "#111318",
          muted: "#5A606B",
        },
        brand: {
          primary: {
            DEFAULT: "rgb(var(--brand-primary-rgb) / <alpha-value>)",
            dark: "var(--brand-primary-dark)",
            hover: "var(--brand-primary-hover)",
            foreground: "var(--brand-primary-foreground)",
          },
          secondary: {
            DEFAULT: "var(--brand-secondary)",
            foreground: "rgb(var(--brand-secondary-foreground-rgb) / <alpha-value>)",
          },
          accent: {
            DEFAULT: "var(--brand-accent)",
            foreground: "var(--brand-accent-foreground)",
          },
          tint: "var(--brand-tint)",
          "tint-navy": "var(--brand-tint-navy)",
          "tint-gold": "var(--brand-tint-gold)",
          border: "var(--brand-border)",
          text: "var(--brand-text)",
          muted: "var(--brand-muted)",
          "product-image": "var(--product-image-background)",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        surface: "hsl(var(--surface))",
        footer: "hsl(var(--footer))",
        "footer-foreground": "hsl(var(--footer-foreground))",
        success: "hsl(var(--success))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        rainbow: {
          red: "hsl(var(--rainbow-red))",
          orange: "hsl(var(--rainbow-orange))",
          yellow: "hsl(var(--rainbow-yellow))",
          green: "hsl(var(--rainbow-green))",
          cyan: "hsl(var(--rainbow-cyan))",
          blue: "hsl(var(--rainbow-blue))",
          purple: "hsl(var(--rainbow-purple))",
          pink: "hsl(var(--rainbow-pink))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        card: "var(--shadow-card)",
        "card-hover": "var(--shadow-elevated)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in-up": {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in-up": "fade-in-up 0.6s ease-out forwards",
        "fade-in": "fade-in 0.5s ease-out forwards",
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
