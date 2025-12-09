'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useCurrency } from '@/contexts/currency-context';
import type { Card as CardType } from '@/lib/types';
import { cn } from '@/lib/utils';
import { ImageIcon } from 'lucide-react';

interface CardItemProps {
  card: CardType;
  index: number;
}

export function CardItem({ card, index }: CardItemProps) {
  const { convertPrice } = useCurrency();

  return (
    <Card 
      className={cn(
        "flex flex-col overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-primary/20 hover:shadow-lg",
        "animate-in fade-in slide-in-from-top-4"
      )}
      style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'backwards' }}
    >
      <CardHeader className="p-0">
        <div className="aspect-video relative bg-muted">
          {card.imageUrl ? (
            <Image
              src={card.imageUrl}
              alt={card.title}
              fill
              className="object-cover shadow-lg shadow-primary/20"
              data-ai-hint={card.imageHint}
            />
          ) : (
            <div className="flex items-center justify-center h-full">
              <ImageIcon className="h-10 w-10 text-muted-foreground" />
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-4">
        <CardTitle className="text-lg font-science-gothic tracking-widest">{card.title}</CardTitle>
        <CardDescription className="mt-2 text-sm text-muted-foreground">{card.description}</CardDescription>
      </CardContent>
      <CardFooter className="p-4 flex justify-between items-center">
        <div className="font-display text-xl font-bold text-primary">
          {convertPrice(card.priceUSD)}
        </div>
        <Button variant="outline" asChild>
          <Link href={`/cards/${card.id}`}>Buy</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
