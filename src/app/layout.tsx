import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Ayursutra – AI Ayurvedic Diet Generator',
  description: 'AI-powered personalized Ayurvedic diet plans tailored to your dominant doshas.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-green-50/50 text-gray-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}
