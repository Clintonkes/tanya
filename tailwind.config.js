import { site } from './src/config/site.js';

/** Colours and fonts come from src/config/site.js. */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    screens: { xs: '420px', sm: '640px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1536px' },
    extend: {
      colors: {
        ...site.colors,
        // Tints derived from the five brand colours.
        paper: '#FBF8F2', // lightest surface (cards on bone)
        moss: '#22332A', // raised surface on ink
        'ink-2': '#1B2B23', // ink, one step up
        rule: '#D8CDB8', // hairlines on bone
        'rule-dark': '#33463B', // hairlines on ink
        'ember-ink': '#B23F0E', // ember-family text on light surfaces (AA)
        'ember-soft': '#FBE1D3', // ember wash
        error: '#A3261B', // errors (AA on bone/paper)
      },
      fontFamily: {
        display: [`"${site.fonts.display}"`, 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: [`"${site.fonts.body}"`, 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: { frame: '84rem', prose: '41rem' },
      letterSpacing: { tag: '0.18em' },
      fontSize: {
        mega: ['clamp(2.9rem, 7.2vw, 7.25rem)', { lineHeight: '0.92', letterSpacing: '-0.035em' }],
        huge: ['clamp(2.25rem, 4.6vw, 4.25rem)', { lineHeight: '0.98', letterSpacing: '-0.03em' }],
        big: ['clamp(1.75rem, 3vw, 2.6rem)', { lineHeight: '1.04', letterSpacing: '-0.02em' }],
      },
      keyframes: {
        enter: { from: { opacity: '0', transform: 'translateY(14px)' }, to: { opacity: '1', transform: 'none' } },
        fade: { from: { opacity: '0' }, to: { opacity: '1' } },
        sweep: { from: { transform: 'translateX(-101%)' }, '55%': { transform: 'translateX(0)' }, to: { transform: 'translateX(101%)' } },
        drift: { from: { backgroundPosition: '0 0' }, to: { backgroundPosition: '56px 0' } },
      },
      animation: {
        enter: 'enter 0.6s cubic-bezier(0.2,0.8,0.2,1) both',
        fade: 'fade 0.25s ease-out both',
        sweep: 'sweep 0.9s cubic-bezier(0.7,0,0.2,1) both',
        drift: 'drift 3s linear infinite',
      },
    },
  },
  plugins: [],
};
