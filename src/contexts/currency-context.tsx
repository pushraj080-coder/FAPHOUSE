'use client';

import React, { createContext, useContext, useState, useMemo, type ReactNode } from 'react';
import { conversionRates, currencies } from '@/lib/data';
import type { Currency, ConversionRates } from '@/lib/types';

type CurrencyContextType = {
  currency: Currency;
  setCurrency: (currencyCode: Currency['code']) => void;
  convertPrice: (priceUSD: number) => string;
  availableCurrencies: Currency[];
};

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
  const [currentCurrency, setCurrentCurrency] = useState<Currency>(currencies[0]);

  const setCurrency = (currencyCode: Currency['code']) => {
    const newCurrency = currencies.find(c => c.code === currencyCode);
    if (newCurrency) {
      setCurrentCurrency(newCurrency);
    }
  };

  const convertPrice = (priceUSD: number) => {
    const rate = conversionRates[currentCurrency.code];
    const convertedPrice = priceUSD * rate;
    
    // Formatting for BTC to show more decimal places
    const formatOptions: Intl.NumberFormatOptions = {
        style: 'currency',
        currency: currentCurrency.code,
        minimumFractionDigits: 2,
    };

    if (currentCurrency.code === 'BTC') {
        formatOptions.minimumFractionDigits = 6;
        formatOptions.maximumFractionDigits = 8;
    } else {
        formatOptions.maximumFractionDigits = 2;
    }

    // Use Intl.NumberFormat for proper currency formatting, but since BTC is not standard, handle it manually.
    if(currentCurrency.code === 'BTC') {
        return `${convertedPrice.toFixed(8)} ${currentCurrency.symbol}`;
    }

    return new Intl.NumberFormat(undefined, formatOptions).format(convertedPrice);
  };

  const value = useMemo(() => ({
    currency: currentCurrency,
    setCurrency,
    convertPrice,
    availableCurrencies: currencies,
  }), [currentCurrency]);

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = (): CurrencyContextType => {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};
