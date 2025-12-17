import type { Card, User, Order, ConversionRates, Currency, PaymentRequest, Notification } from './types';
import { PlaceHolderImages } from './placeholder-images';

const cardImages = PlaceHolderImages.filter(img => img.id.startsWith('card-image-'));

const fixedPrices = [135, 600, 300, 68, 500, 800];
const fixedDescriptions = [
  'A rare and valuable digital asset. Unlocks special privileges and content. 💎 120000 Inr Balance Game',
  'A rare and valuable digital asset. Unlocks special privileges and content. 💎 800000 inr Balance Game',
  'A rare and valuable digital asset. Unlocks special privileges and content. 💎 600000 inr Balance Flipkart',
  'A rare and valuable digital asset. Unlocks special privileges and content.',
  'A rare and valuable digital asset. Unlocks special privileges and content.',
  'A rare and valuable digital asset. Unlocks special privileges and content.',
];


export const getMockCards: () => Card[] = () => Array.from({ length: 12 }, (_, i) => ({
  id: `card-${i + 1}`,
  title: `Exclusive Card ${i + 1}`,
  description: fixedDescriptions[i] || 'A rare and valuable digital asset. Unlocks special privileges and content.',
  priceUSD: i < fixedPrices.length ? fixedPrices[i] : Math.floor(Math.random() * (90 - 24 + 1)) + 24,
  imageUrl: cardImages[i]?.imageUrl || `https://picsum.photos/seed/card${i+1}/600/400`,
  imageHint: cardImages[i]?.imageHint || 'abstract technology',
}));

export const mockUsers: User[] = [
  {
    id: 'user-1',
    name: 'Pushraj',
    email: 'pushraj080@gmail.com',
    avatarUrl: 'https://images.unsplash.com/photo-1657331017197-061601b1de71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxwcm9maWxlJTIwcGVyc29ufGVufDB8fHx8MTc2NTIyMTkxNXww&ixlib=rb-4.1.0&q=80&w=1080',
    bio: 'Digital collector and enthusiast. Trading the rarest cards in the digital world.',
    balance: 3405,
    isAdmin: true,
    status: 'active',
  },
  {
    id: 'user-2',
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
    avatarUrl: `https://picsum.photos/seed/avatar2/100/100`,
    bio: 'Loves collecting digital art.',
    balance: 150.75,
    isAdmin: false,
    status: 'active',
  },
  {
    id: 'user-3',
    name: 'John Smith',
    email: 'john.smith@example.com',
    avatarUrl: `https://picsum.photos/seed/avatar3/100/100`,
    bio: 'Card game champion.',
    balance: 850.00,
    isAdmin: false,
    status: 'active',
  },
  {
    id: 'user-4',
    name: 'Alice Johnson',
    email: 'alice.j@example.com',
    avatarUrl: `https://picsum.photos/seed/avatar4/100/100`,
    bio: 'Just getting started with collecting.',
    balance: 25.50,
    isAdmin: false,
    status: 'active',
  }
];

// This function is now the single source of truth for the initial card set.
const initialMockCards = getMockCards();

export const mockOrders: Order[] = [
  {
    id: 'order-1',
    card: initialMockCards[0],
    quantity: 1,
    purchasePrice: 135,
    purchaseCurrency: 'USD',
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    status: 'opened',
  },
  {
    id: 'order-2',
    card: initialMockCards[4],
    quantity: 2,
    purchasePrice: 72,
    purchaseCurrency: 'USD',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    status: 'new',
  },
];


export const mockPaymentRequests: PaymentRequest[] = [
  {
    id: 'payment-1',
    user: mockUsers[1],
    amount: 100,
    type: 'Crypto Transfer',
    proofUrl: 'https://picsum.photos/seed/proof1/400/300',
    status: 'pending',
    date: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
  },
  {
    id: 'payment-2',
    user: mockUsers[2],
    amount: 50,
    type: 'UPI',
    proofUrl: 'https://picsum.photos/seed/proof2/400/300',
    status: 'pending',
    date: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
  },
  {
    id: 'payment-3',
    user: mockUsers[3],
    amount: 250,
    type: 'Crypto Transfer',
    proofUrl: 'https://picsum.photos/seed/proof3/400/300',
    status: 'pending',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
  },
];

export const mockNotifications: Notification[] = [
    {
        id: 'notif-1',
        userId: 'user-2',
        title: "Payment Approved",
        description: "Your deposit of $100 has been approved.",
        date: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        read: false,
    },
    {
        id: 'notif-2',
        userId: 'user-2',
        title: "New Card Opened",
        description: "You have opened Exclusive Card #5.",
        date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
        read: false,
    },
    {
        id: 'notif-3',
        userId: 'user-2',
        title: "Payment Rejected",
        description: "Your deposit of $50 has been rejected.",
        date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
        read: true,
    }
]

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

// Export the initial cards separately to be used in the context.
export { initialMockCards };
