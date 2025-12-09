'use client';
import { useState, useEffect } from 'react';
import { notFound, useRouter, useParams } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useCurrency } from '@/contexts/currency-context';
import { useAuth } from '@/hooks/use-auth.tsx';
import type { Card as CardType } from '@/lib/types';
import { ArrowLeft, Minus, Plus, ImageIcon } from 'lucide-react';
import Link from 'next/link';
import { useAdminData } from '@/contexts/admin-data-context';

export default function CardPurchasePage() {
  const params = useParams();
  const { cards: allCards, addOrder } = useAdminData();
  const [card, setCard] = useState<CardType | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const { toast } = useToast();
  const router = useRouter();
  const { convertPrice, currency } = useCurrency();
  const { user, updateUser } = useAuth();
  const cardId = params.id as string;

  useEffect(() => {
    if (cardId && allCards.length > 0) {
      const foundCard = allCards.find((c) => c.id === cardId);
      setCard(foundCard);
    }
  }, [cardId, allCards]);

  if (!card) {
    // Render a loading state or return null until the card is found.
    // Or handle notFound() after a timeout if desired.
    return <div>Loading...</div>; // Or a skeleton loader
  }

  const totalPriceUSD = card.priceUSD * quantity;

  const handleBuyNow = () => {
    if (!user || !card) {
      toast({
        title: 'Authentication Error',
        description: 'Please log in to purchase an item.',
        variant: 'destructive',
      });
      return;
    }

    if (user.balance < totalPriceUSD) {
      toast({
        title: 'Insufficient Balance',
        description: `You do not have enough funds to complete this purchase. Required: ${convertPrice(totalPriceUSD)}`,
        variant: 'destructive',
      });
      return;
    }

    // 1. Deduct balance
    const newBalance = user.balance - totalPriceUSD;
    updateUser({ balance: newBalance });

    // 2. Create order
    addOrder({
      card: card,
      quantity: quantity,
      purchasePrice: totalPriceUSD,
      purchaseCurrency: currency.code,
    });

    toast({
      title: 'Purchase Successful!',
      description: `You have successfully purchased ${quantity} x ${card.title}.`,
    });

    // Redirect to orders page
    setTimeout(() => {
      router.push('/orders');
    }, 1500);
  };

  const incrementQuantity = () => setQuantity((q) => q + 1);
  const decrementQuantity = () => setQuantity((q) => Math.max(1, q - 1));

  return (
    <>
      <main className="container mx-auto px-4 py-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Shop
          </Link>
        </Button>
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div className="aspect-video relative rounded-lg overflow-hidden border shadow-lg shadow-primary/20 bg-muted">
            {card.imageUrl ? (
              <Image
                src={card.imageUrl}
                alt={card.title}
                fill
                className="object-cover"
                data-ai-hint={card.imageHint}
              />
            ) : (
              <div className="flex items-center justify-center h-full">
                <ImageIcon className="h-16 w-16 text-muted-foreground" />
              </div>
            )}
          </div>
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl md:text-4xl font-bold font-display tracking-wide text-primary">{card.title}</h1>
            <p className="mt-4 text-muted-foreground">{card.description}</p>
            
            <div className="mt-6">
              <h3 className="text-lg font-semibold">Price per item</h3>
              <p className="text-2xl font-display text-primary">{convertPrice(card.priceUSD)}</p>
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-semibold">Quantity</h3>
              <div className="flex items-center gap-2 mt-2">
                <Button variant="outline" size="icon" onClick={decrementQuantity}>
                  <Minus className="h-4 w-4" />
                </Button>
                <Input
                  type="number"
                  className="w-20 text-center"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                />
                <Button variant="outline" size="icon" onClick={incrementQuantity}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="mt-8 border-t pt-6">
              <div className="flex justify-between items-center">
                <span className="text-xl font-semibold">Total Price:</span>
                <span className="text-3xl font-bold font-display text-primary">
                  {convertPrice(totalPriceUSD)}
                </span>
              </div>
              <Button size="lg" className="w-full mt-4" onClick={handleBuyNow}>
                Buy Now
              </Button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
