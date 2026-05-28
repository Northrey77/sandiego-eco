import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          DEFAULT: '#1E4D7B',
          light: '#2E6BA8',
          dark: '#0D2E4A',
          deep: '#071B2C',
        },
        sand: {
          DEFAULT: '#D4B896',
          light: '#EDE3D3',
          pale: '#F5EFE6',
        },
        cream: '#F8F4EE',
        sage: {
          DEFAULT: '#4A7C59',
          light: '#6BA07A',
          dark: '#2E5039',
          pale: '#EEF4F0',
        },
        charcoal: {
          DEFAULT: '#2C2C2C',
          light: '#4A4A4A',
          muted: '#6B6B6B',
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        ultra: '0.4em',
        widest: '0.25em',
      },
      fontSize: {
        '10xl': ['10rem', { lineHeight: '1' }],
        '11xl': ['12rem', { lineHeight: '1' }],
      },
      maxWidth: {
        '8xl': '90rem',
      },
      animation: {
        'fade-up': 'fadeUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fadeIn 1s ease-out forwards',
        float: 'float 8s ease-in-out infinite',
        'float-slow': 'float 12s ease-in-out infinite',
        'scroll-line': 'scrollLine 2s ease-in-out infinite',
        'bounce-slow': 'bounce 3s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-40px) scale(1.04)' },
        },
        scrollLine: {
          '0%': { height: '0', opacity: '1' },
          '60%': { height: '48px', opacity: '1' },
          '100%': { height: '48px', opacity: '0' },
        },
      },
      backgroundImage: {
        'ocean-gradient': 'linear-gradient(135deg, #071B2C 0%, #0D2E4A 45%, #1E4D7B 80%, #2E6BA8 100%)',
        'hero-vignette': 'radial-gradient(ellipse at center, transparent 40%, rgba(7,27,44,0.6) 100%)',
        'section-fade': 'linear-gradient(to bottom, transparent, #F8F4EE)',
        'sage-gradient': 'linear-gradient(135deg, #2E5039 0%, #4A7C59 60%, #6BA07A 100%)',
        'card-ocean': 'linear-gradient(135deg, #071B2C 0%, #1E4D7B 100%)',
        'card-sage': 'linear-gradient(135deg, #2E5039 0%, #6BA07A 100%)',
        'card-sand': 'linear-gradient(135deg, #8B6914 0%, #D4B896 100%)',
        'card-charcoal': 'linear-gradient(135deg, #1a1a1a 0%, #4A4A4A 100%)',
        'card-teal': 'linear-gradient(135deg, #0D3D3D 0%, #1A7A72 100%)',
        'card-amber': 'linear-gradient(135deg, #5C3408 0%, #C27C2C 100%)',
      },
      boxShadow: {
        premium: '0 20px 60px -10px rgba(0,0,0,0.15)',
        'premium-sm': '0 8px 30px -5px rgba(0,0,0,0.12)',
        card: '0 2px 20px rgba(0,0,0,0.06)',
        'card-hover': '0 12px 40px rgba(0,0,0,0.12)',
      },
    },
  },
  plugins: [],
}

export default config
