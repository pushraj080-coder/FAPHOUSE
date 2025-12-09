'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { mockOrders } from '@/lib/data';
import type { Order } from '@/lib/types';
import { useCurrency } from '@/contexts/currency-context';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [isCardOpen, setIsCardOpen] = useState(false);
  const [openedCardImage, setOpenedCardImage] = useState(PlaceHolderImages.find(img => img.id === 'card-opened-image'));
  const { convertPrice } = useCurrency();

  const handleOpenCard = (orderId: string) => {
    // In a real app, this would be a server action.
    setOrders(prevOrders =>
      prevOrders.map(o => (o.id === orderId ? { ...o, status: 'opened' } : o))
    );
    setIsCardOpen(true);
  };
  
  const handleShowCard = () => {
    setIsCardOpen(true);
  };

  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold font-headline text-primary mb-6">My Orders</h1>
        {orders.length === 0 ? (
          <p className="text-muted-foreground">You haven't purchased any cards yet.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {orders.map((order) => (
              <Card key={order.id} className="flex flex-col">
                <CardHeader>
                  <div className="aspect-video relative rounded-md overflow-hidden">
                    <Image
                      src={order.card.imageUrl}
                      alt={order.card.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardTitle className="pt-4">{order.card.title}</CardTitle>
                  <CardDescription>
                    Purchased on {new Date(order.date).toLocaleDateString()}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p>Quantity: {order.quantity}</p>
                  <p>Price: {convertPrice(order.purchasePrice)}</p>
                </CardContent>
                <CardFooter>
                  {order.status === 'new' ? (
                    <Button className="w-full" onClick={() => handleOpenCard(order.id)}>Open</Button>
                  ) : (
                    <Button variant="secondary" className="w-full" onClick={handleShowCard}>Show</Button>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </main>

      <Dialog open={isCardOpen} onOpenChange={setIsCardOpen}>
        <DialogContent className="sm:max-w-[425px] bg-background border-primary shadow-lg shadow-primary/20">
          <DialogHeader>
            <DialogTitle className="text-primary font-headline text-2xl text-center">Card Revealed!</DialogTitle>
          </DialogHeader>
          <div className="p-4 flex justify-center items-center">
            {openedCardImage && (
              <Image
                src={openedCardImage.imageUrl}
                alt="Opened Card"
                width={300}
                height={200}
                className="rounded-lg object-cover animate-in fade-in zoom-in-90 duration-500"
                data-ai-hint={openedCardImage.imageHint}
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
