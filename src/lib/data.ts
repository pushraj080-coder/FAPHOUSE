

import type { Card, User, Order, ConversionRates, Currency, PaymentRequest, Notification } from './types';
import { PlaceHolderImages } from './placeholder-images';

const cardImages = PlaceHolderImages.filter(img => img.id.startsWith('card-image-'));

const fixedPrices = [135, 600, 300, 68, 500, 800];
const fixedDescriptions = [
  'A rare and valuable digital asset. Unlocks special privileges and content. 🍻 120000 Inr Balance Game',
  'A rare and valuable digital asset. Unlocks special privileges and content. 🍻 800000 Inr Balance Game',
  'A rare and valuable digital asset. Unlocks special privileges and content. 💎 600000 inr Balance Flipkart',
  'A rare and valuable digital asset. Unlocks special privileges and content.',
  'A rare and valuable digital asset. Unlocks special privileges and content.',
  'A rare and valuable digital asset. Unlocks special privileges and content.',
];


export const getMockCards: () => Card[] = () => [
    {
        id: 'card-1',
        title: 'Exclusive Card 1',
        description: 'A rare and valuable digital asset. Unlocks special privileges and content. 🍻 120000 Inr Balance Game',
        priceUSD: 135,
        imageUrl: 'https://i.postimg.cc/DSW9dywq/amex-card.jpg',
        imageHint: 'american express card',
    },
    {
        id: 'card-2',
        title: 'Exclusive Card 2',
        description: 'A rare and valuable digital asset. Unlocks special privileges and content. 🍻 800000 Inr Balance Game',
        priceUSD: 600,
        imageUrl: 'https://i.postimg.cc/HjV9LJZs/amex-card.jpg',
        imageHint: 'american express card',
    },
    {
        id: 'card-3',
        title: 'Exclusive Card 3',
        description: 'A rare and valuable digital asset. Unlocks special privileges and content. 🍻 600000 inr Balance Flipkart',
        priceUSD: 300,
        imageUrl: 'https://i.postimg.cc/s2xXY8v6/amex-card.jpg',
        imageHint: 'american express card',
    },
    {
        id: 'card-4',
        title: 'Exclusive Card 4',
        description: 'A rare and valuable digital asset. Unlocks special privileges and content. 🍻 45000 Inr Balance Cc To Upi',
        priceUSD: 68,
        imageUrl: 'https://images.unsplash.com/photo-1653613842789-29acfb850e75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxjeWJlcnB1bmslMjBhcnR8ZW58MHx8fHwxNzY1MjkyNjA4fDA&ixlib=rb-4.1.0&q=80&w=1080',
        imageHint: 'cyberpunk art',
    },
    {
        id: 'card-5',
        title: 'Exclusive Card 5',
        description: 'A rare and valuable digital asset. Unlocks special privileges and content. 🍻 307000 Inr Balance Game',
        priceUSD: 500,
        imageUrl: 'https://i.postimg.cc/HkvFFLhG/amex-gold.jpg',
        imageHint: 'american express gold',
    },
    {
        id: 'card-6',
        title: 'Exclusive Card 6',
        description: 'A rare and valuable digital asset. Unlocks special privileges and content. 🍻 335000 Inr Balance Giftcard',
        priceUSD: 800,
        imageUrl: 'https://i.postimg.cc/vH48p1fK/mastercard-black.png',
        imageHint: 'mastercard black',
    },
    {
        id: 'card-7',
        title: 'Exclusive Card 7',
        description: 'A rare and valuable digital asset. Unlocks special privileges and content. 🍻 28500 Inr Balance Cc To Upi',
        priceUSD: Math.floor(Math.random() * (90 - 24 + 1)) + 24,
        imageUrl: 'https://images.unsplash.com/photo-1652141668690-2bdf88d9f2d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxuYXR1cmUlMjB0ZWNobm9sb2d5fGVufDB8fHx8MTc2NTI5MjYwOHww&ixlib=rb-4.1.0&q=80&w=1080',
        imageHint: 'nature technology',
    },
     {
        id: 'card-8',
        title: 'Exclusive Card 8',
        description: 'A rare and valuable digital asset. Unlocks special privileges and content. 🍻 32000 Inr Balance Game',
        priceUSD: Math.floor(Math.random() * (90 - 24 + 1)) + 24,
        imageUrl: 'https://images.unsplash.com/photo-1659776026024-ab5d7c6b4433?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxsaXF1aWQlMjBtZXRhbHxlbnwwfHx8fDE3NjUyNTgzNDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
        imageHint: 'liquid metal',
    },
     {
        id: 'card-9',
        title: 'Exclusive Card 9',
        description: 'A rare and valuable digital asset. Unlocks special privileges and content. 🍻 62000 Inr Balance Game',
        priceUSD: Math.floor(Math.random() * (90 - 24 + 1)) + 24,
        imageUrl: 'https://images.unsplash.com/photo-1717444308695-cacce29f6991?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8ZGF0YSUyMHN0cmVhbXxlbnwwfHx8fDE3NjUyMzgzNjd8MA&ixlib=rb-4.1.0&q=80&w=1080',
        imageHint: 'data stream',
    },
    {
        id: 'card-10',
        title: 'Exclusive Card 10',
        description: 'A rare and valuable digital asset. Unlocks special privileges and content. 🍻 56000 Inr Balance Game',
        priceUSD: Math.floor(Math.random() * (90 - 24 + 1)) + 24,
        imageUrl: 'https://images.unsplash.com/photo-1597733336794-12d05021d510?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxuZXVyYWwlMjBuZXR3b3JrfGVufDB8fHx8MTc2NTE3NjI3MXww&ixlib=rb-4.1.0&q=80&w=1080',
        imageHint: 'neural network',
    },
    {
        id: 'card-11',
        title: 'Exclusive Card 11',
        description: 'A rare and valuable digital asset. Unlocks special privileges and content. 🍻 45000 Inr Balance Game',
        priceUSD: Math.floor(Math.random() * (90 - 24 + 1)) + 24,
        imageUrl: 'https://images.unsplash.com/photo-1635957645025-d26009c61aa2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxob2xvZ3JhcGhpYyUyMHRleHR1cmV8ZW58MHx8fHwxNzY1MjUyODEwfDA&ixlib=rb-4.1.0&q=80&w=1080',
        imageHint: 'holographic texture',
    },
    {
        id: 'card-12',
        title: 'Exclusive Card 12',
        description: 'A rare and valuable digital asset. Unlocks special privileges and content. 🍻 90000 Inr Balance Game',
        priceUSD: Math.floor(Math.random() * (90 - 24 + 1)) + 24,
        imageUrl: 'https://images.unsplash.com/photo-1660165088018-5a47b88ffcf8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxnbGl0Y2glMjBhcnR8ZW58MHx8fHwxNzY1MjkxNjI1fDA&ixlib=rb-4.1.0&q=80&w=1080',
        imageHint: 'glitch art',
    },
];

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



    

    








    