import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // AIxDesign brand kit (brand/AIxDesign-Brand-Kit/BRAND-GUIDE.md)
      colors: {
        ink: '#09111F',
        blue: '#2878FF',
        cyan: '#73D7F3',
        paper: '#F7F9FC',
        silver: '#E3EAF3',
        slate: '#526071',
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
