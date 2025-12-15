'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import type { Order } from '@/lib/types';
import { useCurrency } from '@/contexts/currency-context';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ImageIcon, Download } from 'lucide-react';
import { useAdminData } from '@/contexts/admin-data-context';
import Link from 'next/link';

const DOWNLOAD_LINK = "https://drive.google.com/file/d/1Vcs-YjuoHUpZjXOHuELN6uszFd42n5US/view?usp=sharing";

export default function OrdersPage() {
  const { orders, updateOrder } = useAdminData();
  const [isCardOpen, setIsCardOpen] = useState(false);
  const [openedCardImage, setOpenedCardImage] = useState(PlaceHolderImages.find(img => img.id === 'card-opened-image'));
  const { convertPrice } = useCurrency();
  const router = useRouter();

  const handleOpenCard = (order: Order) => {
    updateOrder({ ...order, status: 'opened' });
    setIsCardOpen(true);
  };
  
  const handleShowCard = () => {
    setIsCardOpen(true);
  };

  return (
    <>
      <main className="container mx-auto px-4 py-8">
        <button onClick={() => router.back()} className="flex items-center text-3xl font-bold font-science-gothic text-primary mb-6 hover:text-primary-foreground transition-colors">
          <ArrowLeft className="mr-2 h-6 w-6" />
          My Orders
        </button>
        {orders.length === 0 ? (
          <p className="text-muted-foreground">You haven't purchased any cards yet.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {orders.map((order) => (
              <Card key={order.id} className="flex flex-col">
                <CardHeader>
                  <div className="aspect-video relative rounded-md overflow-hidden bg-muted">
                    {order.card.imageUrl ? (
                        <Image
                        src={order.card.imageUrl}
                        alt={order.card.title}
                        fill
                        className="object-cover shadow-lg shadow-primary/20"
                        />
                    ) : (
                        <div className="flex items-center justify-center h-full">
                            <ImageIcon className="h-10 w-10 text-muted-foreground" />
                        </div>
                    )}
                  </div>
                  <CardTitle className="pt-4 font-science-gothic">{order.card.title}</CardTitle>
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
                    <Button className="w-full" onClick={() => handleOpenCard(order)}>Open</Button>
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
            <DialogTitle className="text-primary font-science-gothic text-2xl text-center">Card Revealed!</DialogTitle>
          </DialogHeader>
          <div className="p-4 flex justify-center items-center">
            {openedCardImage && (
              <Image
                src={openedCardImage.imageUrl}
                alt="Opened Card"
                width={300}
                height={200}
                className="rounded-lg object-cover animate-in fade-in zoom-in-90 duration-500 shadow-lg shadow-primary/20"
                data-ai-hint={openedCardImage.imageHint}
              />
            )}
          </div>
          <DialogFooter>
            <Button asChild>
                <Link href={DOWNLOAD_LINK} target='_blank' rel="noopener noreferrer">
                    <Download className="mr-2 h-4 w-4" />
                    Get Link
                </Link>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
