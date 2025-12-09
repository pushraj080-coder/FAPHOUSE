import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { CurrencyProvider } from '@/contexts/currency-context';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { AuthProvider } from '@/hooks/use-auth.tsx';
import { AdminDataProvider } from '@/contexts/admin-data-context';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { AppGate } from '@/components/app-gate';

export const metadata: Metadata = {
  title: 'CardTrade',
  description: 'The ultimate marketplace for exclusive cards.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Poppins:wght@400;600&family=Goldman:wght@700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={cn(
          'min-h-screen bg-background font-body antialiased',
        )}
      >
        <FirebaseClientProvider>
          <AuthProvider>
            <AdminDataProvider>
              <CurrencyProvider>
                <AppGate>
                  <div className="relative flex min-h-screen flex-col">
                    <Header />
                    <div className="flex-1">{children}</div>
                    <Footer />
                  </div>
                </AppGate>
                <Toaster />
              </CurrencyProvider>
            </AdminDataProvider>
          </AuthProvider>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
