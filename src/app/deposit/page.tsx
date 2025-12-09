'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Copy } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth.tsx';
import { useAdminData } from '@/contexts/admin-data-context';

const CRYPTO_ADDRESS = 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh';

export default function DepositPage() {
  const { toast } = useToast();
  const router = useRouter();
  const { user } = useAuth();
  const { addRequest } = useAdminData();
  const [cryptoProofPreview, setCryptoProofPreview] = useState<string | null>(null);
  const [giftCardProofPreview, setGiftCardProofPreview] = useState<string | null>(null);

  const showSuccessMessages = () => {
    toast({
      title: 'Thank you for your deposit!',
      description: 'Your submission has been received and is pending review.',
    });

    setTimeout(() => {
      toast({
        title: 'Payment in Process',
        description: 'Please wait for confirmation. This may take a few minutes.',
        variant: 'default',
      });
    }, 3000);
    
    setTimeout(() => {
      router.push('/notifications');
    }, 6000);
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, setPreview: (url: string | null) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>, type: 'Crypto Transfer' | 'Gift Card', proofUrl: string | null) => {
    e.preventDefault();
    if (!user) {
      toast({ title: 'Not Logged In', description: 'You must be logged in to make a deposit.', variant: 'destructive' });
      return;
    }

    const formData = new FormData(e.currentTarget);
    const amountStr = formData.get('amount') as string;
    
    if (!amountStr || !proofUrl) {
      toast({ title: 'Missing Information', description: 'Please provide an amount and upload proof of payment.', variant: 'destructive' });
      return;
    }
    
    const amount = parseFloat(amountStr);

    addRequest({
      user,
      amount,
      type,
      proofUrl,
    });
    
    showSuccessMessages();
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(CRYPTO_ADDRESS);
    toast({
      title: 'Copied!',
      description: 'Crypto address copied to clipboard.',
    });
  };

  return (
    <>
      <main className="container mx-auto px-4 py-8 flex justify-center">
        <Tabs defaultValue="crypto" className="w-full max-w-md">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="crypto">Crypto Transfer</TabsTrigger>
            <TabsTrigger value="giftcard">Pay With Gift Card</TabsTrigger>
          </TabsList>
          <TabsContent value="crypto">
            <Card>
              <CardHeader>
                <CardTitle className="font-science-gothic text-2xl">Crypto Transfer</CardTitle>
                <CardDescription>Deposit using your cryptocurrency wallet.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={(e) => handleSubmit(e, 'Crypto Transfer', cryptoProofPreview)} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Our Bitcoin Address</Label>
                    <div className="flex items-center gap-2">
                      <Input readOnly value={CRYPTO_ADDRESS} />
                      <Button type="button" size="icon" variant="ghost" onClick={copyToClipboard}>
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="crypto-amount">Amount (USD)</Label>
                    <Input id="crypto-amount" name="amount" type="number" placeholder="e.g., 100" required />
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="crypto-proof">Upload your payment proof</Label>
                    <Input id="crypto-proof" name="proof" type="file" required className="file:text-foreground" accept="image/*" onChange={(e) => handleFileChange(e, setCryptoProofPreview)} />
                  </div>
                  <Button type="submit" className="w-full">Submit</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="giftcard">
            <Card>
              <CardHeader>
                <CardTitle className="font-science-gothic text-2xl">Pay With Gift Card</CardTitle>
                <CardDescription>Redeem a gift card to add funds to your account.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={(e) => handleSubmit(e, 'Gift Card', giftCardProofPreview)} className="space-y-4">
                   <div className="space-y-2">
                    <Label htmlFor="giftcard-amount">Amount (USD)</Label>
                    <Input id="giftcard-amount" name="amount" type="number" placeholder="e.g., 50" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="giftcard-code">Gift Card Code</Label>
                    <Input id="giftcard-code" name="code" placeholder="Enter your gift card code" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="giftcard-proof">Upload your payment proof</Label>
                    <Input id="giftcard-proof" name="proof" type="file" required className="file:text-foreground" accept="image/*" onChange={(e) => handleFileChange(e, setGiftCardProofPreview)} />
                  </div>
                  <Button type="submit" className="w-full">Submit</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </>
  );
}
