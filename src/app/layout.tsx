'use client';

import { Inter } from 'next/font/google';
import './globals.css';
import { usePathname } from 'next/navigation';
import AppShell from '@/components/layout/AppShell';
import AuthGuard from '@/components/layout/AuthGuard';
import { DataProvider } from '@/context/DataContext';
import { Toaster } from 'react-hot-toast';

const inter = Inter({ subsets: ['latin'] });

function LayoutSwitcher({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/login';

  if (isLoginPage) {
    // Login page: NO wrappers, NO auth check, NO data fetch
    // Renders instantly with zero overhead
    return <>{children}</>;
  }

  // All other pages: auth check first, then shell
  return (
    <AuthGuard>
      <DataProvider>
        <AppShell>
          {children}
        </AppShell>
      </DataProvider>
    </AuthGuard>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <head>
        <title>Savvy School Admin Portal</title>
        <meta name="description" content="Admin portal for Savvy School Harram Campus" />
      </head>
      <body className={`${inter.className} h-full antialiased`}>
        <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
        <LayoutSwitcher>
          {children}
        </LayoutSwitcher>
      </body>
    </html>
  );
}
