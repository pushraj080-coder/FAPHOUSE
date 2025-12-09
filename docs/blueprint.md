# **App Name**: CardTrade

## Core Features:

- User Authentication: Allow new users to register and existing users to log in to the website.
- Card Display: Display 12 cards with prices; the first six cards have fixed prices, and the remaining cards have random prices between $24 and $90. Enable currency conversion (INR, USD, Euro, BTC, and 3-4 other currencies).
- Card Purchase: Enable users to select a card, choose a quantity, and purchase it. The balance is deducted from the user's wallet, and a success message and notification appear.
- Order Management: Allow users to view purchased cards in 'My Orders,' open the card, and reveal an image (cardx.png) with animation. Implement a balance check to prevent purchases when the user has insufficient funds.
- User Profile Management: Enable users to update their profile picture and bio.
- Balance Deposit: Implement crypto transfer and gift card payment methods. Crypto transfers display a crypto address and require a payment screenshot upload, forwarded to the admin Telegram bot (chat ID: 8044436359). Include Telegram bot integration. Successful deposits credit the user's account, while rejected deposits trigger a notification.
- Support Access: Provide a support option at the bottom to contact @pf5.2 on Instagram for help.

## Style Guidelines:

- Primary color: Vibrant purple (#9400D3), drawing inspiration from the app's premium theme. 
- Background color: Deep, dark gray (#0A0A0C), providing a modern, high-end feel.
- Accent color: Soft blue (#64B5F6), used to highlight interactive elements and CTAs.
- Headline font: 'Caveat', a stylish cursive font for main headings, Note: currently only Google Fonts are supported.
- Body font: 'Poppins', a geometric sans-serif font for general text. Note: currently only Google Fonts are supported.
- Jersey font: 'Goldman', a bold display font for numbers and pricing.
- Use a set of consistent and modern icons to represent various functions and categories. Use a dollar sign icon for Balance.
- Implement a responsive grid layout to ensure optimal viewing experience on various devices. Header with sticky property. Cards laid out in a grid format: 3 per line on desktop, 2 on tablet, 1 on mobile.
- Subtle animations when cards are opened and when new cards are loaded.