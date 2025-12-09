import type { Card, User, Order, ConversionRates, Currency } from './types';
import { PlaceHolderImages } from './placeholder-images';

const cardImages = PlaceHolderImages.filter(img => img.id.startsWith('card-image-'));

const fixedPrices = [135, 96, 536, 68, 36, 59];

export const mockCards: Card[] = Array.from({ length: 12 }, (_, i) => ({
  id: `card-${i + 1}`,
  title: `Exclusive Card #${i + 1}`,
  description: 'A rare and valuable digital asset. Unlocks special privileges and content.',
  priceUSD: i < fixedPrices.length ? fixedPrices[i] : Math.floor(Math.random() * (90 - 24 + 1)) + 24,
  imageUrl: cardImages[i]?.imageUrl || `https://picsum.photos/seed/card${i+1}/600/400`,
  imageHint: cardImages[i]?.imageHint || 'abstract technology',
}));

export const mockUsers: User[] = [
  {
    id: 'user-1',
    name: 'Pushraj',
    email: 'pushraj080@gmail.com',
    avatarUrl: PlaceHolderImages.find(img => img.id === 'user-avatar-1')?.imageUrl || '',
    bio: 'Digital collector and enthusiast. Trading the rarest cards in the digital world.',
    balance: 3405,
    isAdmin: true,
  },
  {
    id: 'user-2',
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
    avatarUrl: 'https://picsum.photos/seed/avatar2/100/100',
    bio: 'Loves collecting digital art.',
    balance: 150.75,
    isAdmin: false,
  },
  {
    id: 'user-3',
    name: 'John Smith',
    email: 'john.smith@example.com',
    avatarUrl: 'https://picsum.photos/seed/avatar3/100/100',
    bio: 'Card game champion.',
    balance: 850.00,
    isAdmin: false,
  },
  {
    id: 'user-4',
    name: 'Alice Johnson',
    email: 'alice.j@example.com',
    avatarUrl: 'https://picsum.photos/seed/avatar4/100/100',
    bio: 'Just getting started with collecting.',
    balance: 25.50,
    isAdmin: false,
  }
];

export const mockUser: User | null = mockUsers[0];


export const mockOrders: Order[] = [
  {
    id: 'order-1',
    card: mockCards[0],
    quantity: 1,
    purchasePrice: 135,
    purchaseCurrency: 'USD',
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    status: 'opened',
  },
  {
    id: 'order-2',
    card: mockCards[4],
    quantity: 2,
    purchasePrice: 72,
    purchaseCurrency: 'USD',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    status: 'new',
  },
];

export const currencies: Currency[] = [
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'BTC', name: 'Bitcoin', symbol: '₿' },
    { code: 'GBP', name: 'British Pound', symbol: '£' },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
];

export const conversionRates: ConversionRates = {
    USD: 1,
    INR: 83.50,
    EUR: 0.92,
    BTC: 0.000015,
    GBP: 0.79,
    JPY: 157.50,
};
