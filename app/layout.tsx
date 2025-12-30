
// app/layout.tsx
'use client';


import { LogtoProvider } from '@logto/react';
import './globals.css';
import { Outfit } from 'next/font/google';

const outfit = Outfit({ subsets: ['latin'] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={outfit.className}>
        <LogtoProvider
          config={{
            endpoint: 'https://s7m8gi.logto.app/',
            appId: '89xtnm0zdyyyy35z1wwwk',
          }}
        >
          {children}
        </LogtoProvider>
      </body>
    </html>
  );
}
