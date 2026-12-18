import type { Config } from 'tailwindcss'

/**
 * Brand tokens. Swap these values to re-theme the whole site.
 * Fonts are wired through CSS variables set by next/font in the frontend layout.
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#8a5a3b',
          dark: '#6b4429',
          light: '#b98a63',
        },
        accent: '#c9a66b',
        ink: {
          DEFAULT: '#1d1c1a',
          soft: '#4a4743',
          muted: '#6f6a63',
        },
        sand: {
          DEFAULT: '#f7f4ee',
          dark: '#ece6db',
        },
        line: '#ddd5c7',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        site: '80rem',
      },
    },
  },
}

export default config
