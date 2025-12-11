'use client';
import { CurrencySwitcher } from '@/components/currency-switcher';
import { UserNav } from '@/components/user-nav';
import { Logo } from '@/components/logo';

export function Header() {

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 animate-in fade-in-0 slide-in-from-top-4 duration-500">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <div className="flex-1 flex items-center justify-start">
        </div>
        
        <div className="flex-1 flex justify-center">
           <Logo />
        </div>

        <div className="flex-1 flex items-center justify-end space-x-4">
          <CurrencySwitcher />
          <UserNav />
        </div>
      </div>
    </header>
  );
}
