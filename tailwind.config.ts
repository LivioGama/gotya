import type { Config } from 'tailwindcss';

export default {
  theme: {
    extend: {
      colors: {
        'brand-primary': '#fbbf24',
        muted: '#a0a0a0',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
        sans: ['JetBrains Mono', 'monospace'],
      },
    },
  },
} satisfies Config;
