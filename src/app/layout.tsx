import type { Metadata } from 'next';
import { Inter, Outfit, Plus_Jakarta_Sans } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://localhost:3000'),
  title: 'Aryan Jadhav | Android Developer, AI Builder & Digital Marketer',
  description:
    'Portfolio of Aryan Jadhav — Software Developer, Android Kotlin Builder, AI Workflow Architect, and Digital Marketer.',
  keywords: [
    'android developer',
    'kotlin',
    'jetpack compose',
    'ai builder',
    'next.js developer',
    'digital marketing',
    'seo',
    'shopify developer',
  ],
  openGraph: {
    title: 'Aryan Jadhav | Android Developer, AI Builder & Digital Marketer',
    description:
      'Software Developer, Android Kotlin Builder & Digital Marketer crafting native apps, Next.js platforms, and growth systems.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} ${jakarta.variable} font-jakarta bg-[#F8FAFC] text-[#0F172A] antialiased`}
      >
        <GoogleAnalytics />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: 'rgba(11, 15, 25, 0.95)',
              color: '#F8FAFC',
              border: '1px solid rgba(110, 231, 183, 0.35)',
              backdropFilter: 'blur(12px)',
              borderRadius: '14px',
            },
            success: {
              iconTheme: { primary: '#4ADE80', secondary: '#0B0F19' },
            },
          }}
        />
        {children}
      </body>
    </html>
  );
}
