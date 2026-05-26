import './globals.css'

export const metadata = {
  title: 'Chill - Movie Streaming Platform',
  description: 'Watch TV Shows Online, Watch Movies Online',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
