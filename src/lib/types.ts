export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  bio: string;
  balance: number;
  isAdmin: boolean;
};

export type Card = {
  id: string;
  title: string;
  description: string;
  priceUSD: number;
  imageUrl: string;
  imageHint: string;
};

export type Order = {
  id: string;
  card: Card;
  quantity: number;
  purchasePrice: number;
  purchaseCurrency: 'USD' | 'INR' | 'EUR' | 'BTC' | 'GBP' | 'JPY';
  date: Date;
  status: 'new' | 'opened';
};

export type Currency = {
  code: 'USD' | 'INR' | 'EUR' | 'BTC' | 'GBP' | 'JPY';
  name: string;
  symbol: string;
};

export type ConversionRates = {
  [key in Currency['code']]: number;
};
