import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
});

import Navbar from '@/components/layout/Navbar';

import Footer from '@/components/layout/Footer';

import WaitlistModal from '@/components/WaitlistModal';

export const metadata: Metadata = {
  title: 'AutoApplier | Your workflow on autopilot',
  description: 'AI Job Agent that automates your applications.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased selection:bg-accent/30 selection:text-white flex flex-col min-h-screen`}>
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <WaitlistModal />
      </body>
    </html>
  );
}
