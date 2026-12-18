/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Exact values from Emote's own tokens (frontend-new/src/index.css
      // :root) — pitch-black canvas, warm parchment ink, neutral cool-grey
      // borders. Ported as literal hex since Lumen has no CSS-variable
      // theme layer to re-theme at runtime.
      colors: {
        void: '#040407', // --emote-canvas
        band: '#09090d', // --emote-band
        surface: '#101016', // --emote-surface
        'surface-alt': '#0c0c11', // --emote-surface-alt
        line: '#2a2a36', // --emote-border
        'line-strong': '#3e3e4e', // --emote-border-strong
        ink: '#f2e6d4', // --emote-ink
        'ink-soft': '#cdbba3', // --emote-ink-soft
        'ink-faint': '#a8957d', // --emote-ink-faint
        'ink-faintest': '#7d6c59', // --emote-ink-faintest
        violet: '#5d0ec0', // --emote-accent
        'violet-ink': '#f5f3ff', // --emote-accent-ink (text ON violet)
        gold: '#f0a35e', // --emote-warm
        cool: '#8fb3d9', // --emote-cool
        rose: '#d9909a', // --emote-rose
        // Real star spectral-class colors (frontend-new's Starfield), fixed
        // regardless of theme — mostly blue-white/white, rarer warm giants.
        'star-blue': '#9bb0ff',
        'star-blue-white': '#cad7ff',
        'star-white': '#f8f7ff',
        'star-yellow-white': '#fff4ea',
        'star-orange': '#ffd2a1',
        'star-red': '#ffaa78',
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        serif: ['"Newsreader"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      // Mirrors Emote's own fixed type scale (frontend-new/src/styles/globals.css) —
      // every bit of UI text picks one of these instead of an arbitrary size.
      fontSize: {
        'emote-caption': ['0.75rem', { lineHeight: '1.4' }],
        'emote-muted': ['0.875rem', { lineHeight: '1.5' }],
        'emote-body': ['1rem', { lineHeight: '1.5' }],
        'emote-card-title': ['1.125rem', { lineHeight: '1.35', letterSpacing: '-0.015em' }],
        'emote-section': ['1.25rem', { lineHeight: '1.35', letterSpacing: '-0.02em' }],
        'emote-display': ['2.25rem', { lineHeight: '1.2', letterSpacing: '-0.025em' }],
      },
      // Exact port of frontend-new's shadow-emote.
      boxShadow: {
        emote: '0 1px 2px rgba(74, 50, 32, 0.06), 0 8px 24px -4px rgba(74, 50, 32, 0.12)',
      },
      keyframes: {
        breathe: {
          '0%, 100%': { opacity: 0.6, transform: 'scale(0.92)' },
          '50%': { opacity: 1, transform: 'scale(1.08)' },
        },
        // Exact port of frontend-new's twinkle — opacity driven by a
        // per-dot --twinkle-base custom property set inline by Starfield.
        twinkle: {
          '0%, 100%': { opacity: 'var(--twinkle-base, 0.4)' },
          '50%': { opacity: 'calc(var(--twinkle-base, 0.4) * 0.25)' },
        },
      },
      animation: {
        breathe: 'breathe 1.8s ease-in-out infinite',
        twinkle: 'twinkle 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
