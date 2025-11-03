import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#DED7FE',
          dark: '#C7BFF0',
          light: '#EDE9FE',
          text: '#7437FF',
        },
        secondary: '#A78BFA',
        accent: '#F3E8FF',
        text: {
          dark: '#1a1a1a',
          light: '#4B5563',
        },
        border: '#e5e7eb',
        success: '#10b981',
        error: '#ef4444',
        background: '#f9fafb',
        glass: {
          DEFAULT: 'rgba(255, 255, 255, 0.75)',
          border: 'rgba(255, 255, 255, 0.25)',
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glass': '0 4px 10px rgba(116, 55, 255, 0.05), inset 0 0 1px rgba(255,255,255,0.2)',
        'glass-hover': '0 8px 25px rgba(116, 55, 255, 0.15), inset 0 0 1px rgba(255,255,255,0.3)',
        'premium': '0 10px 40px rgba(116, 55, 255, 0.1)',
        'glow': '0 0 20px rgba(116, 55, 255, 0.3)',
      },
      keyframes: {
        'slide-in-right': {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
        'scale-in': {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -30px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
        },
        'float-slower': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(-30px, 30px) scale(1.05)' },
        },
        'blob-spin': {
          '0%': { transform: 'translate(0, 0) scale(1) rotate(0deg)' },
          '33%': { transform: 'translate(30px, -20px) scale(1.1) rotate(120deg)' },
          '66%': { transform: 'translate(-20px, 30px) scale(0.95) rotate(240deg)' },
          '100%': { transform: 'translate(0, 0) scale(1) rotate(360deg)' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'spin-slower': {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.7' },
        },
        'orbit': {
          '0%': { transform: 'rotate(0deg) translateX(60px) rotate(0deg)' },
          '100%': { transform: 'rotate(360deg) translateX(60px) rotate(-360deg)' },
        },
        'orbit-reverse': {
          '0%': { transform: 'rotate(180deg) translateX(60px) rotate(-180deg)' },
          '100%': { transform: 'rotate(540deg) translateX(60px) rotate(-540deg)' },
        },
      },
      animation: {
        'slide-in-right': 'slide-in-right 0.3s ease-out',
        'slide-up': 'slide-up 0.4s ease-out',
        'fade-in': 'fade-in 0.3s ease-in',
        'shimmer': 'shimmer 3s linear infinite',
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
        'scale-in': 'scale-in 0.3s ease-out',
        'float-slow': 'float-slow 20s ease-in-out infinite',
        'float-slower': 'float-slower 25s ease-in-out infinite',
        'blob-spin': 'blob-spin 30s ease-in-out infinite',
        'spin-slow': 'spin-slow 3s linear infinite',
        'spin-slower': 'spin-slower 4s linear infinite',
        'pulse-slow': 'pulse-slow 3s ease-in-out infinite',
        'orbit': 'orbit 4s linear infinite',
        'orbit-reverse': 'orbit-reverse 4s linear infinite',
      },
      backgroundImage: {
        'gradient-shimmer': 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
        'gradient-purple': 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)',
        'gradient-purple-hover': 'linear-gradient(135deg, #6D28D9 0%, #8B5CF6 100%)',
        'gradient-radial': 'radial-gradient(circle, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
export default config

