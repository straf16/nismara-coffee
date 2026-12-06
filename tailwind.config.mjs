/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        sage: {
          DEFAULT: '#8DA089',
          soft: '#EEF2EC',
          tint: '#E2E9DF',
          deep: '#6E826A',
        },
        forest: {
          DEFAULT: '#546652',
          dark: '#3E4D3C',
          ink: '#2C372B',
        },
        gold: {
          DEFAULT: '#D8B76E',
          warm: '#B89347',
          ink: '#785B1C',
          light: '#F2E3BA',
        },
        alabaster: {
          DEFAULT: '#FAF9F6',
          warm: '#F3F0E8',
        },
        charcoal: {
          DEFAULT: '#1E221E',
          muted: '#4A524A',
        },
        stonehair: '#E4E2DC',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '14px',
      },
    },
  },
  plugins: [],
};
