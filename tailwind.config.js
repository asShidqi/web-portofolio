/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'metro-blue': '#476BAC',
        'metro-muted-blue': '#6687A4',
        'metro-sage': '#8AA89D',
        'metro-yellow': '#F89B13',
        'metro-orange': '#F75829',
        'bg-base': '#FCFDFD',
        'text-main': '#1A202C',
        'text-muted': '#4A5568',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        metro: '0 10px 40px -10px rgba(71, 107, 172, 0.1)',
      },
    },
  },
  plugins: [],
}
