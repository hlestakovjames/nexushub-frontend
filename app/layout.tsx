import type { Metadata, Viewport } from 'next';

import './globals.css';

export const metadata: Metadata = {
  applicationName: 'Nexus Hub Group',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Nexus Hub Group',
  },
  metadataBase: new URL('https://www.nexushubgroup.co.ke'),
  title: {
    default: 'Nexus Hub Group | Technology, Innovation & Enterprise',
    template: '%s | Nexus Hub Group',
  },
  description:
    'Nexus Hub Group brings together technology, innovation, media and enterprise, empowering businesses through innovative digital solutions.',
  alternates: {
    types: {
      'application/rss+xml': [
        { url: '/feed.xml', title: 'Nexus Hub Group Publications & Insights RSS Feed' },
      ],
    },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#050A30',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-[#050A30] antialiased">
        {children}
      </body>
    </html>
  );
}
