'use client';
import { CurrencySwitcher } from '@/components/currency-switcher';
import { UserNav } from '@/components/user-nav';
import { Logo } from '@/components/logo';
import Link from 'next/link';
import { useAuth } from '@/hooks/use-auth.tsx';
import { useEffect, useState } from 'react';
import { Button } from '../ui/button';

export function Header() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 animate-in fade-in-0 slide-in-from-top-4 duration-500">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <div className="flex-1 flex items-center justify-start">
          <Logo />
        </div>

        <div className="flex flex-1 items-center justify-center">
          <Link href="/">
            <span className="font-science-gothic text-2xl font-bold uppercase tracking-widest text-primary [text-shadow:_2px_2px_4px_rgba(0,0,0,0.7)] hover:text-primary-foreground transition-colors">
              Flean Cc Shop
            </span>
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-4">
          {mounted ? (
            <>
              <CurrencySwitcher />
              <UserNav />
            </>
          ) : (
            <>
              <div className="w-20 h-9 bg-muted rounded-md animate-pulse"></div>
              <div className="w-10 h-10 bg-muted rounded-full animate-pulse"></div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
