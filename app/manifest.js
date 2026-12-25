export const dynamic = 'force-static'
export default function manifest() {
  return {
    name: 'Eurovya',
    short_name: 'Eurovya',
    start_url: '/',
    display: 'browser',
    background_color: '#FFFAF8',
    theme_color: '#FCE4EC',
    icons: [192, 512].map((size) => ({
      src: '/identite/icon-' + size + '.png',
      type: 'image/png',
      sizes: size + 'x' + size,
    })),
  }
}
