'use client';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useCurrency } from '@/contexts/currency-context';
import type { Currency } from '@/lib/types';

export function CurrencySwitcher() {
  const { currency, setCurrency, availableCurrencies } = useCurrency();

  const handleValueChange = (value: Currency['code']) => {
    setCurrency(value);
  };

  return (
    <Select value={currency.code} onValueChange={handleValueChange}>
      <SelectTrigger className="w-[80px] h-9">
        <SelectValue placeholder="Currency" />
      </SelectTrigger>
      <SelectContent>
        {availableCurrencies.map((c) => (
          <SelectItem key={c.code} value={c.code}>
            {c.code}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
