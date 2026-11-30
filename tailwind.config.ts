import type { Config } from 'tailwindcss'

// Semantic tokens read CSS variables so one set of classes serves both themes.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        bg: token('c-bg'),
        surface: token('c-surface'),
        raised: token('c-raised'),
        fg: token('c-fg'),
        muted: token('c-muted'),
        subtle: token('c-subtle'),
        line: token('c-line'),
        accent: token('c-accent'),
        'accent-ink': token('c-accent-ink'),
        info: token('c-info'),
        'info-ink': token('c-info-ink'),
        'on-accent': token('c-on-accent'),
        // Brand palette, for reference and fixed-colour surfaces.
        midnight: '#101828',
        deepslate: '#1E293B',
        brand: '#14B8A6',
        softcyan: '#38BDF8',
        offwhite: '#F8FAFC',
        charcoal: '#1F2937',
        mutedslate: '#64748B',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        soft: '0 1px 2px rgb(16 24 40 / 0.06), 0 1px 3px rgb(16 24 40 / 0.08)',
      },
    },
  },
  plugins: [],
}

export default config
