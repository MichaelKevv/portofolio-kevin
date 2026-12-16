import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Outfit', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Outfit', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        background: "#06050f",
        foreground: "#f5f3ff",
        surface: "#0d0b1c",
        card: "rgba(255, 255, 255, 0.03)",
        "card-foreground": "#ffffff",
        primary: {
            DEFAULT: "#8b5cf6",
            foreground: "#ffffff",
        },
        secondary: {
            DEFAULT: "#22d3ee",
            foreground: "#000000",
        },
        accent: {
            DEFAULT: "#e879f9",
            foreground: "#000000",
        },
        border: "rgba(255, 255, 255, 0.1)",
      },
      animation: {
        'blob': 'blob 7s infinite',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'float': 'float 7s ease-in-out infinite',
        'float-delayed': 'float 7s ease-in-out 1.5s infinite',
        'marquee': 'marquee 32s linear infinite',
      },
      keyframes: {
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      }
    }
  }
}
