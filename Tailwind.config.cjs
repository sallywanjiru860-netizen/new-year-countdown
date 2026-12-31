module.exports = {
  content: ['./index.html', './Src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'Segoe UI', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
        mono: ['DM Mono', 'Courier New', 'monospace'],
      },
      colors: {
        lodge: {
          gold: '#c47c2b',
          hover: '#b06d20',
          highlight: '#f0aa56',
          ink: '#191816',
          dark: '#141312',
          cream: '#f9f7f4',
          card: '#f4efe8',
          muted: '#5e5950',
          border: '#e6dfd5',
        },
      },
    backgroundImage: {
      'page-glow': 'radial-gradient(ellipse at 75% 47%, rgba(240, 170, 86, 0.17), transparent 42%), radial-gradient(ellipse at 5% 98%, rgba(196, 124, 43, 0.2), transparent 38%), radial-gradient(ellipse at 54% 70%, rgba(223, 99, 74, 0.08), transparent 42%), linear-gradient(128deg, #17110f 0%, #2a1e16 53%, #1b1714 100%)',
      'dialog-glow': 'radial-gradient(ellipse at 10% 18%, rgba(240, 170, 86, 0.16), transparent 34%), radial-gradient(ellipse at 88% 20%, rgba(196, 124, 43, 0.14), transparent 36%), radial-gradient(ellipse at 52% 93%, rgba(139, 91, 48, 0.18), transparent 39%), linear-gradient(180deg, #141312 0%, #211b15 57%, #191816 100%)',
      'clock-panel': 'linear-gradient(145deg, rgba(53, 38, 25, 0.82), rgba(20, 19, 18, 0.9)), radial-gradient(ellipse at 50% 0, rgba(240, 170, 86, 0.14), transparent 60%)',
      'scene-haze': 'radial-gradient(ellipse at 50% 69%, rgba(196, 124, 43, 0.14), transparent 42%), radial-gradient(ellipse at 50% 100%, rgba(240, 170, 86, 0.13), transparent 34%)',
      'light-floor': 'radial-gradient(ellipse at 50% 12%, rgba(240, 170, 86, 0.24), transparent 48%), repeating-linear-gradient(90deg, transparent 0 76px, rgba(240, 170, 86, 0.07) 77px 78px, transparent 79px 144px)',
      'light-beam': 'linear-gradient(90deg, transparent, var(--beam-color), transparent)',
      crystal: 'linear-gradient(110deg, rgba(255, 244, 223, 0.78), var(--prism-color) 28%, rgba(255, 255, 255, 0.12) 48%, rgba(33, 27, 21, 0.84) 70%, var(--prism-color))',
      'crystal-facet': 'linear-gradient(135deg, rgba(255, 244, 223, 0.58), transparent 72%)',
      'year-gradient': 'linear-gradient(110deg, #c47c2b 5%, #f0aa56 36%, #fff1d2 65%, #e38d45 96%)',
      'celebration-stars': 'radial-gradient(2.4px 2.4px at 5% 12%, #fff4df 90%, transparent), radial-gradient(2px 2px at 12% 38%, #f0aa56 90%, transparent), radial-gradient(2.2px 2.2px at 18% 72%, #ffe3b0 90%, transparent), radial-gradient(2px 2px at 26% 20%, #fff4df 90%, transparent), radial-gradient(2.5px 2.5px at 33% 48%, #f0aa56 90%, transparent), radial-gradient(2px 2px at 39% 85%, #fff4df 90%, transparent), radial-gradient(2.2px 2.2px at 46% 11%, #ffe3b0 90%, transparent), radial-gradient(2px 2px at 53% 63%, #fff4df 90%, transparent), radial-gradient(2.5px 2.5px at 61% 30%, #f0aa56 90%, transparent), radial-gradient(2px 2px at 68% 79%, #fff4df 90%, transparent), radial-gradient(2.2px 2.2px at 75% 16%, #ffe3b0 90%, transparent), radial-gradient(2.4px 2.4px at 82% 55%, #fff4df 90%, transparent), radial-gradient(2px 2px at 89% 27%, #f0aa56 90%, transparent), radial-gradient(2.5px 2.5px at 96% 73%, #fff4df 90%, transparent)',
      'celebration-stars-alt': 'radial-gradient(1.8px 1.8px at 8% 82%, #fff4df 90%, transparent), radial-gradient(2.2px 2.2px at 15% 17%, #ffe3b0 90%, transparent), radial-gradient(1.8px 1.8px at 23% 58%, #f0aa56 90%, transparent), radial-gradient(2.2px 2.2px at 30% 91%, #fff4df 90%, transparent), radial-gradient(1.8px 1.8px at 43% 35%, #fff4df 90%, transparent), radial-gradient(2.2px 2.2px at 50% 77%, #f0aa56 90%, transparent), radial-gradient(1.8px 1.8px at 58% 8%, #fff4df 90%, transparent), radial-gradient(2.2px 2.2px at 66% 51%, #ffe3b0 90%, transparent), radial-gradient(1.8px 1.8px at 73% 91%, #fff4df 90%, transparent), radial-gradient(2.2px 2.2px at 79% 35%, #f0aa56 90%, transparent), radial-gradient(1.8px 1.8px at 93% 11%, #fff4df 90%, transparent)',
    },
    keyframes: {
      'countdown-bounce': {
        '0%, 100%': { transform: 'translateY(0) scale(1)' },
        '28%': { transform: 'translateY(-13px) scale(1.05)' },
        '52%': { transform: 'translateY(0) scale(0.98)' },
        '70%': { transform: 'translateY(-5px) scale(1.02)' },
      },
      'beam-sweep': {
        '0%, 100%': { opacity: '0.18', transform: 'rotate(var(--sweep-from)) scaleX(0.88)' },
        '50%': { opacity: '0.4', transform: 'rotate(var(--sweep-to)) scaleX(1.06)' },
      },
      'stars-twinkle': {
        from: { opacity: '0.62' },
        to: { opacity: '1' },
      },
      'flare-pulse': {
        from: { opacity: '0.42', transform: 'scale(0.72)' },
        to: { opacity: '1', transform: 'scale(1.08)' },
      },
      'prism-float': {
        '0%, 100%': { transform: 'translate3d(0, 0, 0) rotateX(var(--prism-tilt-x)) rotateY(var(--prism-tilt-y)) rotateZ(var(--prism-tilt-z))' },
        '50%': { transform: 'translate3d(0, -17px, 22px) rotateX(calc(var(--prism-tilt-x) + 7deg)) rotateY(calc(var(--prism-tilt-y) - 9deg)) rotateZ(calc(var(--prism-tilt-z) + 4deg))' },
      },
      'scene-enter': {
        from: { opacity: '0' },
        to: { opacity: '1' },
      },
      'title-word-reveal': {
        '0%': {
          opacity: '0',
          clipPath: 'inset(0 50% 0 50%)',
          filter: 'blur(14px) brightness(2.8)',
          letterSpacing: '.16em',
          transform: 'perspective(1100px) translate3d(0, 30px, -180px) rotateX(58deg) rotateY(-16deg) skewX(-8deg) scale(0.72)',
          textShadow: '0 0 32px rgba(240, 170, 86, 0)',
        },
        '18%': {
          opacity: '1',
          clipPath: 'inset(0 14% 0 14%)',
          filter: 'blur(5px) brightness(2.2)',
          transform: 'perspective(1100px) translate3d(0, -4px, 18px) rotateX(-12deg) rotateY(9deg) skewX(3deg) scale(1.04)',
          textShadow: '0 0 26px rgba(240, 170, 86, 0.95)',
        },
        '28%': {
          clipPath: 'inset(0)',
          filter: 'blur(0) brightness(1.4)',
          letterSpacing: '-.015em',
          transform: 'perspective(1100px) translate3d(-3px, 0, 0) rotateY(-3deg) skewX(-2deg) scale(1.02)',
        },
        '36%': {
          transform: 'perspective(1100px) translate3d(3px, 0, 0) rotateY(3deg) skewX(2deg) scale(1.02)',
        },
        '48%': {
          filter: 'blur(0) brightness(1.12)',
          letterSpacing: '-.055em',
          transform: 'perspective(1100px) translate3d(0, 0, 8px) rotateX(0) rotateY(0) skewX(0) scale(1)',
          textShadow: '0 0 18px rgba(240, 170, 86, 0.28)',
        },
        to: {
          opacity: '1',
          clipPath: 'inset(0)',
          filter: 'blur(0) brightness(1)',
          letterSpacing: '-.055em',
          transform: 'perspective(1100px) translate3d(0, 0, 0) rotateX(0) rotateY(0) skewX(0) scale(1)',
          textShadow: '0 0 10px rgba(240, 170, 86, 0.18)',
        },
      },
      'year-reveal': {
        from: { opacity: '0', transform: 'perspective(800px) rotateX(56deg) translate3d(0, 34px, -120px) scale(0.62)' },
        '70%': { opacity: '1' },
        to: { opacity: '1', transform: 'perspective(800px) rotateX(0) translate3d(0, 0, 0) scale(1)' },
      },
      'year-shimmer': {
        '0%, 100%': { backgroundPosition: '0% 50%' },
        '50%': { backgroundPosition: '100% 50%' },
      },
      'brand-flame': {
        '0%, 100%': {
          transform: 'translateY(0) scale(1)',
          color: '#f9f7f4',
          textShadow: '0 0 8px rgba(240, 170, 86, 0.2)',
        },
        '25%': {
          transform: 'translateY(-2px) skewX(-2deg)',
          color: '#fff1d2',
          textShadow: '0 0 8px #fff1d2, 0 0 18px rgba(240, 170, 86, 0.9), 0 -4px 10px rgba(223, 99, 74, 0.45)',
        },
        '50%': {
          transform: 'translateY(1px) scaleY(0.97)',
          color: '#f0aa56',
          textShadow: '0 0 14px rgba(240, 170, 86, 0.8), 0 0 22px rgba(223, 99, 74, 0.5)',
        },
        '75%': {
          transform: 'translateY(-1px) skewX(1deg)',
          color: '#f9f7f4',
          textShadow: '0 0 11px rgba(240, 170, 86, 0.65), 0 -3px 8px rgba(223, 99, 74, 0.35)',
        },
      },
      'brand-glow': {
        '0%, 100%': { opacity: '0.86', textShadow: '0 0 6px rgba(240, 170, 86, 0.12)' },
        '50%': { opacity: '1', textShadow: '0 0 18px rgba(240, 170, 86, 0.55)' },
      },
      'letter-fall': {
        '0%': {
          opacity: '0',
          filter: 'blur(7px)',
          transform: 'translate3d(0, -38px, 0) rotateX(55deg) scale(0.72)',
        },
        '58%': {
          opacity: '1',
          filter: 'blur(0)',
          transform: 'translate3d(0, 4px, 0) rotateX(-8deg) scale(1.08)',
        },
        '82%': { transform: 'translate3d(0, -2px, 0) rotateX(2deg) scale(0.98)' },
        '100%': {
          opacity: '1',
          filter: 'blur(0)',
          transform: 'translate3d(0, 0, 0) rotateX(0) scale(1)',
        },
      },
      'letter-burn': {
        '0%, 12%': {
          opacity: '1',
          color: '#fff1d2',
          filter: 'brightness(1)',
          textShadow: '0 0 0 rgba(255, 170, 64, 0)',
          transform: 'translate3d(0, 0, 0) scale(1)',
        },
        '30%': {
          color: '#fff4df',
          filter: 'brightness(2.2)',
          textShadow: '0 0 8px #fff1d2, 0 0 18px #f0aa56, 0 0 30px #df634a',
          transform: 'translate3d(0, -2px, 0) scale(1.04)',
        },
        '58%': {
          color: '#f0aa56',
          filter: 'brightness(1.8)',
          textShadow: '0 0 9px #f0aa56, 0 0 24px #df634a',
          transform: 'translate3d(0, -9px, 0) skewX(-5deg)',
        },
        '82%': {
          opacity: '0.55',
          color: '#df634a',
          filter: 'blur(2px) brightness(1.8)',
          textShadow: '0 0 16px #df634a',
          transform: 'translate3d(0, -20px, 0) rotateZ(5deg) scale(0.92)',
        },
        '100%': {
          opacity: '0',
          color: '#6b3219',
          filter: 'blur(8px) brightness(1.5)',
          textShadow: '0 0 0 rgba(223, 99, 74, 0)',
          transform: 'translate3d(0, -34px, 0) rotateZ(10deg) scale(0.76)',
        },
      },
      'title-zoom-sequence': {
        '0%, 100%': {
          transform: 'perspective(1000px) translateZ(0) scale(1)',
          filter: 'brightness(1)',
        },
        '7%': {
          transform: 'perspective(1000px) translateZ(60px) scale(1.22)',
          filter: 'brightness(1.5)',
        },
        '12%': {
          transform: 'perspective(1000px) translateZ(32px) scale(1.12)',
          filter: 'brightness(1.25)',
        },
        '17%': {
          transform: 'perspective(1000px) translateZ(-6px) scale(0.98)',
          filter: 'brightness(1.08)',
        },
        '22%': {
          transform: 'perspective(1000px) translateZ(0) scale(1)',
          filter: 'brightness(1)',
        },
      },
    },
    animation: {
      'countdown-bounce': 'countdown-bounce 700ms cubic-bezier(0.34, 1.56, 0.64, 1)',
      'beam-sweep': 'beam-sweep 7.5s ease-in-out infinite',
      'stars-twinkle': 'stars-twinkle 3s ease-in-out infinite alternate',
      'flare-pulse': 'flare-pulse 2.8s ease-in-out infinite alternate',
      'prism-float': 'prism-float 6.5s ease-in-out infinite',
      'scene-enter': 'scene-enter 550ms ease-out both',
      'title-word': 'title-word-reveal 1250ms cubic-bezier(0.16, 0.8, 0.3, 1) both',
      'title-zoom': 'title-zoom-sequence 4200ms ease-in-out infinite',
      'brand-flame': 'brand-flame 3s ease-in-out infinite',
      'brand-glow': 'brand-glow 4s ease-in-out infinite',
      'letter-fall': 'letter-fall 1250ms cubic-bezier(0.16, 0.8, 0.3, 1) both',
      'letter-burn': 'letter-burn 2200ms cubic-bezier(0.42, 0, 0.65, 1) both',
      year: 'year-reveal 1200ms 280ms cubic-bezier(0.16, 0.8, 0.3, 1) both, year-shimmer 3.6s 1.6s ease-in-out infinite',
    },
  },
  },
  plugins: [],
};