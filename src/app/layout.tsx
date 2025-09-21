import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { AuthProvider } from '@/lib/contexts/auth-context';
import { AppearanceProvider } from '@/lib/contexts/appearance-context';
import { ErrorBoundary } from '@/components/ui/error-boundary';
import { PWAProvider } from '@/components/pwa/pwa-provider';
import { QueryProvider } from '@/lib/providers/query-provider';
import { cn } from '@/lib/utils';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'Kriyzen - AI Productivity Coach',
  description: 'The AI productivity coach that adapts to you. With mood-aware scheduling, behavioral learning, and privacy-first AI, Kriyzen helps you achieve your goals and build lasting habits.',
  keywords: ['productivity', 'AI coach', 'habit tracking', 'task management', 'mood tracking', 'PWA'],
  authors: [{ name: 'Kriyzen Team' }],
  creator: 'Kriyzen',
  publisher: 'Kriyzen',
  manifest: '/manifest.json',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://kriyzen.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_APP_URL || 'https://kriyzen.com',
    title: 'Kriyzen - AI Productivity Coach',
    description: 'The AI productivity coach that adapts to you. With mood-aware scheduling, behavioral learning, and privacy-first AI.',
    siteName: 'Kriyzen',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Kriyzen - AI Productivity Coach',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kriyzen - AI Productivity Coach',
    description: 'The AI productivity coach that adapts to you. With mood-aware scheduling, behavioral learning, and privacy-first AI.',
    images: ['/og-image.png'],
    creator: '@kriyzen',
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
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  other: {
    'mobile-web-app-capable': 'yes',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#059669',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <QueryProvider>
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}