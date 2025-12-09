'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useCurrency } from '@/contexts/currency-context';
import type { Card as CardType } from '@/lib/types';

interface CardItemProps {
  card: CardType;
}

export function CardItem({ card }: CardItemProps) {
  const { convertPrice } = useCurrency();

  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-primary/20 hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="aspect-video relative">
          <Image
            src={card.imageUrl}
            alt={card.title}
            fill
            className="object-cover"
            data-ai-hint={card.imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-4">
        <CardTitle className="text-lg">{card.title}</CardTitle>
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
