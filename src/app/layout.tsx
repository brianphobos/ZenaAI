import './globals.css';
import { Inter } from 'next/font/google';
import { Providers } from '@/components/providers';
import { Toaster } from 'react-hot-toast';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'ZenaAI - Crypto Development Platform',
  description: 'Build and deploy crypto applications across multiple blockchains with AI assistance',
  keywords: 'crypto, blockchain, development, AI, DeFi, Web3, dApps',
  authors: [{ name: 'ZenaAI Team' }],
  creator: 'ZenaAI',
  publisher: 'ZenaAI',
  openGraph: {
    title: 'ZenaAI - Crypto Development Platform',
    description: 'Build and deploy crypto applications across multiple blockchains with AI assistance',
    url: 'https://zena-ai.com',
    siteName: 'ZenaAI',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'ZenaAI Platform',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ZenaAI - Crypto Development Platform',
    description: 'Build and deploy crypto applications across multiple blockchains with AI assistance',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen bg-background">
            {children}
          </div>
          <Toaster
            position="bottom-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'hsl(var(--card))',
                color: 'hsl(var(--card-foreground))',
                border: '1px solid hsl(var(--border))',
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}