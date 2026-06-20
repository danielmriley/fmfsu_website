/** @type {import('tailwindcss').Config} */
module.exports = {
  // Scan every template (and content, for safety) so the JIT engine emits
  // exactly the utility classes the site uses — including arbitrary values.
  content: ['./layouts/**/*.html', './content/**/*.md'],
  theme: {
    extend: {
      colors: {
        garnet: { DEFAULT: '#782F40', dark: '#5a1f2e', light: '#9a4a5c' },
        gold:   { DEFAULT: '#CEB888', dark: '#b09a6a', light: '#e8d9b4' },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      // Brand colours for `prose` blocks, matching the previous hand-rolled rules.
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            '--tw-prose-body': theme('colors.gray.800'),
            '--tw-prose-headings': theme('colors.gray.900'),
            '--tw-prose-links': theme('colors.garnet.DEFAULT'),
            '--tw-prose-quote-borders': theme('colors.gold.DEFAULT'),
            a: { textDecoration: 'none', '&:hover': { textDecoration: 'underline' } },
            blockquote: {
              backgroundColor: '#fdf8f0',
              borderRadius: '0 0.5rem 0.5rem 0',
              paddingTop: '1rem',
              paddingBottom: '1rem',
              paddingRight: '1.25rem',
              fontStyle: 'normal',
            },
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
