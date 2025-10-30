import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Premier Catering Services | Delicious Events',
  description: 'Professional catering services for weddings, corporate events, and special occasions',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
