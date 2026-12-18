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
        // Monochrome, matching the black-and-white Planit logo.
        brand: {
          DEFAULT: '#111111',
          dark: '#333333',
        },
        accent: '#9a9a9a',
        ink: {
          DEFAULT: '#111111',
          soft: '#3f3f3f',
          muted: '#6b6b6b',
        },
        sand: {
          DEFAULT: '#ffffff',
          dark: '#f3f3f1',
        },
        line: '#e2e2df',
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
