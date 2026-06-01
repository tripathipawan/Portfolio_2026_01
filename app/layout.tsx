import type { Metadata } from 'next';
import { Fraunces, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Providers } from '@/app/providers';

const fraunces = Fraunces({
  variable: '--font-fraunces',
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
});

const inter = Inter({
  variable: '--font-geist',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const jetbrains = JetBrains_Mono({
  variable: '--font-jetbrains',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://pawan-tripathi.vercel.app'),
  title: 'Pawan Tripathi — Frontend Developer & React Specialist',
  description:
    'Premium portfolio of Pawan Tripathi. Passionate Frontend Developer from Uttarakhand, India. BCA student at MAHGU with 75+ projects. React.js, TypeScript, Tailwind CSS specialist.',
  keywords: [
    'Frontend Developer',
    'React Developer',
    'React.js',
    'TypeScript',
    'Tailwind CSS',
    'JavaScript',
    'Web Developer',
    'UI/UX',
    'Portfolio',
  ],
  authors: [{ name: 'Pawan Tripathi' }],
  creator: 'Pawan Tripathi',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://pawan-tripathi.vercel.app',
    title: 'Pawan Tripathi — Frontend Developer & React Specialist',
    description:
      'Premium portfolio of Pawan Tripathi. Passionate Frontend Developer from Uttarakhand, India with 75+ projects and expertise in React.js, TypeScript, and Tailwind CSS.',
    siteName: 'Pawan Tripathi Portfolio',
    images: [
      {
        url: '/og.svg',
        width: 1200,
        height: 630,
        alt: 'Pawan Tripathi Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pawan Tripathi — Frontend Developer & React Specialist',
    description:
      'Premium portfolio of Pawan Tripathi. Passionate Frontend Developer from Uttarakhand, India with 75+ projects.',
    images: ['/og.svg'],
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
      <head>
        <meta name="theme-color" content="#050505" />
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Pawan Tripathi',
              url: 'https://pawan-tripathi.vercel.app',
              image: 'https://pawan-tripathi.vercel.app/og.svg',
              jobTitle: 'Frontend Developer',
              worksFor: {
                '@type': 'Organization',
                name: 'Tripathi Dev Lab',
              },
              alumniOf: {
                '@type': 'EducationalOrganization',
                name: 'Maharaja Agrasen Himalayan Garhwal University (MAHGU)',
              },
              sameAs: [
                'https://github.com/tripathipawan',
                'https://www.linkedin.com/in/pawantripathi',
                'https://youtube.com/@tripathidevlab',
                'https://www.instagram.com/tripathidevlab',
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${fraunces.variable} ${inter.variable} ${jetbrains.variable} bg-carbon text-bone font-body antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
