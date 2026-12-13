import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        court: '#EAE7DD',   // фон — цвет бетона беговой дорожки
        paper: '#FFFDF8',   // поверхность карточек
        ink: '#14171B',     // основной текст, тёмные блоки
        signal: '#FF4B1F',  // акцент — «дорожный конус»
        deep: '#1C3A63',    // вторичный акцент — линия корта
        line: '#C9C3B2'     // границы, разделители
      },
      fontFamily: {
        display: ['Oswald', 'ui-sans-serif', 'sans-serif'],
        sans: ['Manrope', 'ui-sans-serif', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace']
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        }
      },
      animation: {
        marquee: 'marquee 24s linear infinite'
      }
    }
  }
}
