import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Furniture Store - Premium Home Furniture',
  description: 'Discover our curated collection of premium furniture designed to transform your living spaces into havens of comfort and style.',
  keywords: 'furniture, home decor, living room, bedroom, dining room, office furniture',
  authors: [{ name: 'Furniture Store' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}