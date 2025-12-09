'use client';
import { useEffect, useState } from 'react';
import { getMockCards } from '@/lib/data';
import { CardItem } from './card-item';
import type { Card } from '@/lib/types';

export function CardGrid() {
  const [cards, setCards] = useState<Card[]>([]);

  useEffect(() => {
    setCards(getMockCards());
  }, []);

  return (
    <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {cards.map((card, index) => (
        <CardItem key={card.id} card={card} index={index} />
      ))}
    </div>
  );
}
