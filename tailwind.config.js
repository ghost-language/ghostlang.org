/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}', './content/**/*.mdx'],
  theme: {
    extend: {
      colors: {
        paper: 'var(--paper)',
        card: 'var(--card)',
        well: 'var(--well)',
        line: 'var(--line)',
        faint: 'var(--faint)',
        mute: 'var(--mute)',
        ink: 'var(--ink)',
        glow: 'var(--glow)',
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'monospace'],
      },
      borderRadius: { island: '20px', card: '18px', well: '12px' },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
