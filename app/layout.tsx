import type { Metadata, Viewport } from 'next'
import { Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { getGlobalJsonLd } from '@/lib/schema'
import './globals.css'

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: '--font-poppins'
})

export const metadata: Metadata = {
  metadataBase: new URL('https://m2digitalmedia.com'),
  title: 'M2 Digital Media | Your Growth, Our Mission',
  description: 'M2 Digital Media is your all-in-one social media and web solutions partner. We blend creativity, strategy, and technology to grow your brand and deliver real results.',
  keywords: ['digital marketing', 'social media', 'web development', 'SEO', 'meta ads', 'video editing', 'Shopify', 'WordPress'],
  authors: [{ name: 'M2 Digital Media' }],
  openGraph: {
    title: 'M2 Digital Media | Your Growth, Our Mission',
    description: 'We Build Brands That Grow Online. Your all-in-one digital partner for social media, web development, and online growth.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'M2 Digital Media | Your Growth, Our Mission',
    description: 'We Build Brands That Grow Online.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const themeScript = `
  try {
    var storedTheme = localStorage.getItem('m2-theme');
    var theme = storedTheme || 'light';
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.dataset.theme = theme;
  } catch (error) {
    document.documentElement.classList.remove('dark');
    document.documentElement.dataset.theme = 'light';
  }
`

export const viewport: Viewport = {
  themeColor: '#02474f',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const globalJsonLd = getGlobalJsonLd()

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalJsonLd) }}
        />
      </head>
      <body className={`${poppins.variable} font-sans antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
