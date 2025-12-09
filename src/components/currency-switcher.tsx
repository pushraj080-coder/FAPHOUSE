'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from './ui/button';
import { useCurrency } from '@/contexts/currency-context';
import { Globe } from 'lucide-react';

export function CurrencySwitcher() {
  const { currency, setCurrency, availableCurrencies } = useCurrency();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm">
          <Globe className="h-4 w-4 mr-1" />
          {currency.code}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuRadioGroup value={currency.code} onValueChange={setCurrency}>
          {availableCurrencies.map((c) => (
            <DropdownMenuRadioItem key={c.code} value={c.code}>
              {c.name} ({c.symbol})
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
