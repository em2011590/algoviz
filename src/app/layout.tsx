import type { Metadata } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/Providers';
import { ThemeWrapper } from '@/components/ThemeWrapper';
import { AuthProvider } from '@/context/AuthContext';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-display' });
const jetBrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'AlgoViz — Algorithm & Data Structure Visualizer',
  description: 'Learn algorithms and data structures through stunning 3D visualizations, interactive simulations, and step-by-step execution.',
  keywords: ['algorithms', 'data structures', 'visualizer', 'learning', 'sorting', 'graphs', 'trees'],
  openGraph: {
    title: 'AlgoViz — Algorithm & Data Structure Visualizer',
    description: 'Master algorithms with 3D visualizations, interactive simulations, and deep exploration tools.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable} antialiased`}
      >
        <AuthProvider>
          <Providers>
            <ThemeWrapper>
              {children}
            </ThemeWrapper>
          </Providers>
        </AuthProvider>
      </body>
    </html>
  );
}
