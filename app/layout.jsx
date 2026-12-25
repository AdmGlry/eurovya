import { robotsFor } from './visibility'
import { base } from './seo'
import '@fontsource-variable/plus-jakarta-sans/index.css'
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import './style.css'

export const metadata = {
  metadataBase: base,
  verification: { google: 'A3FSrYOV7xRXbBG77HV6Y4UMb5wC6T-zZ71NMW31rpc' },
  icons: {
    icon: [
      { url: '/identite/favicon.svg', type: 'image/svg+xml' },
      { url: '/identite/favicon-32.png', sizes: '32x32' },
    ],
    apple: '/identite/apple-touch-icon.png',
  },
  title: 'Eurovya | Soins Deliplus et Dontodent au Maroc',
  description:
    'Découvrez en avant-première les soins Deliplus et Dontodent au Maroc. Choisissez vos soins du visage, des pieds et du sourire à l’unité.',
  robots: robotsFor('/'),
}
export default function Layout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
