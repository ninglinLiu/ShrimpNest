/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-base': '#0d0d0f',
        'bg-panel': '#141418',
        'bg-card': '#1a1a20',
        'bg-hover': '#1f1f26',
        'accent-primary': '#d4541a',
        'accent-signal': '#00d4ff',
        'accent-gold': '#c8a84b',
        'text-primary': '#e8e4dc',
        'text-muted': '#8a8890',
        'text-dim': '#54525a',
        'status-ok': '#3ddc84',
        'status-warn': '#ffb347',
        'status-danger': '#ff4757',
        'border-subtle': '#2a2a32',
        'border-glow': '#d4541a40',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-orange': '0 0 12px rgba(212, 84, 26, 0.4), 0 0 24px rgba(212, 84, 26, 0.15)',
        'glow-cyan': '0 0 12px rgba(0, 212, 255, 0.4), 0 0 24px rgba(0, 212, 255, 0.15)',
        'glow-gold': '0 0 12px rgba(200, 168, 75, 0.4)',
        'glow-green': '0 0 8px rgba(61, 220, 132, 0.5)',
        'panel': '0 0 0 1px rgba(42, 42, 50, 0.8), 0 8px 32px rgba(0, 0, 0, 0.4)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan': 'scan 4s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'flicker': 'flicker 0.15s infinite',
        'ping-slow': 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
}
