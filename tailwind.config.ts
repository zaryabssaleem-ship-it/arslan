import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        navy: '#071a2d',
        midnight: '#0f2542',
        crimson: '#a61d2b',
        gold: '#cfa24a',
      },
      boxShadow: {
        glow: '0 20px 80px rgba(166,29,43,0.18)',
      },
      backgroundImage: {
        mesh: 'radial-gradient(circle at top left, rgba(207,162,74,0.2), transparent 35%), linear-gradient(135deg, rgba(7,26,45,0.95), rgba(15,37,66,0.95))',
      },
    },
  },
  plugins: [],
} satisfies Config;
