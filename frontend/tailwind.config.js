/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        teal: {
          primary: 'var(--color-primary-teal)',
          secondary: 'var(--color-secondary-teal)',
          dark: '#0f7d69',
        },
        mint: {
          DEFAULT: 'var(--color-mint-green)',
          light: 'var(--color-light-mint)',
          soft: 'var(--color-soft-bg)',
        },
        navy: 'var(--color-dark-navy)',
        body: 'var(--color-body-text)',
        muted: 'var(--color-muted-text)',
        line: 'var(--color-border)',
      },
      fontFamily: {
        heading: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        body: ['"Figtree"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px rgba(16, 42, 54, 0.06)',
        card: '0 14px 40px rgba(21, 155, 131, 0.08)',
        button: '0 10px 24px rgba(21, 155, 131, 0.25)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
    },
  },
  plugins: [],
};
