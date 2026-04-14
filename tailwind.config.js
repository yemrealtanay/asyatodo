/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'candy-pink': '#FFB3C6',
        'bubblegum': '#FF85A1',
        'lavender': '#C9B8FF',
        'lavender-dark': '#A088FF',
        'sky': '#B8E0FF',
        'mint': '#B8F0E6',
        'mint-dark': '#7DDFC8',
        'peach': '#FFD5B8',
        'coral': '#FFB3A7',
        'cream': '#FFFBF5',
        'text-dark': '#3D3557',
        'note-pink': '#FFE4EE',
        'note-lavender': '#EDE4FF',
        'note-blue': '#E4F0FF',
        'note-mint': '#E4FFF8',
        'note-yellow': '#FFF8E4',
        'note-peach': '#FFE8E4',
      },
      fontFamily: {
        nunito: ['Nunito', 'sans-serif'],
      },
      animation: {
        'bounce-in': 'bounceIn 0.3s ease-out',
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-up': 'slideUp 0.25s ease-out',
      },
      keyframes: {
        bounceIn: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '70%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
