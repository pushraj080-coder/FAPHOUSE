

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  bio: string;
  balance: number;
  isAdmin: boolean;
  status: 'active' | 'blocked';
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

export type PaymentRequest = {
  id:string;
  user: User;
  amount: number;
  type: 'Crypto Transfer' | 'UPI' | 'Flipkart Gift Card';
  proofUrl: string;
  status: 'pending' | 'approved' | 'rejected';
  date: Date;
}

export type Currency = {
  code: 'USD' | 'INR' | 'EUR' | 'BTC' | 'GBP' | 'JPY';
  name: string;
  symbol: string;
};

export type ConversionRates = {
  [key in Currency['code']]: number;
};

export type Notification = {
  id: string;
  userId: string;
  title: string;
  description: string;
  date: Date;
  read: boolean;
};

    
