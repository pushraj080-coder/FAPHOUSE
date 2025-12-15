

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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { ScrollArea } from '@/components/ui/scroll-area';

const CRYPTO_ADDRESS = 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh';
const UPI_ID = 'example@upi';

type FormData = {
  amount: number;
  type: 'Crypto Transfer' | 'UPI' | 'Flipkart Gift Card';
  proofUrl: string;
};

export default function DepositPage() {
  const { toast } = useToast();
  const router = useRouter();
  const { user } = useAuth();
  const { addRequest } = useAdminData();
  const [cryptoProofPreview, setCryptoProofPreview] = useState<string | null>(null);
  const [upiProofPreview, setUpiProofPreview] = useState<string | null>(null);
  const [flipkartProofPreview, setFlipkartProofPreview] = useState<string | null>(null);
  const [showTermsDialog, setShowTermsDialog] = useState(false);
  const [formDataToSubmit, setFormDataToSubmit] = useState<FormData | null>(null);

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

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!user) {
      toast({ title: 'Not Logged In', description: 'You must be logged in to make a deposit.', variant: 'destructive' });
      return;
    }
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    const amountStr = formData.get('amount') as string;
    
    let type: FormData['type'];
    let proofUrl: string | null;

    switch(form.id) {
        case 'crypto-form':
            type = 'Crypto Transfer';
            proofUrl = cryptoProofPreview;
            break;
        case 'upi-form':
            type = 'UPI';
            proofUrl = upiProofPreview;
            break;
        case 'flipkart-form':
            type = 'Flipkart Gift Card';
            proofUrl = flipkartProofPreview;
            break;
        default:
            return;
    }
    
    if (!amountStr || !proofUrl) {
      toast({ title: 'Missing Information', description: 'Please provide an amount and upload proof of payment.', variant: 'destructive' });
      return;
    }
    
    const amount = parseFloat(amountStr);

    setFormDataToSubmit({ amount, type, proofUrl });
    setShowTermsDialog(true);
  };
  
  const proceedWithSubmission = () => {
    if (!formDataToSubmit || !user) return;

    addRequest({
      user,
      amount: formDataToSubmit.amount,
      type: formDataToSubmit.type,
      proofUrl: formDataToSubmit.proofUrl,
    });
    
    setShowTermsDialog(false);
    setFormDataToSubmit(null);
    showSuccessMessages();
  };


  const copyToClipboard = (textToCopy: string) => {
    navigator.clipboard.writeText(textToCopy);
    toast({
      title: 'Copied!',
      description: 'Address copied to clipboard.',
    });
  };

  return (
    <>
      <main className="container mx-auto px-4 py-8 flex justify-center">
        <Tabs defaultValue="crypto" className="w-full max-w-md">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="crypto">Crypto</TabsTrigger>
            <TabsTrigger value="upi">UPI</TabsTrigger>
            <TabsTrigger value="flipkart">Flipkart</TabsTrigger>
          </TabsList>
          <TabsContent value="crypto">
            <Card>
              <CardHeader>
                <CardTitle className="font-science-gothic text-2xl">Crypto Transfer</CardTitle>
                <CardDescription>Deposit using your cryptocurrency wallet.</CardDescription>
              </CardHeader>
              <CardContent>
                <form id="crypto-form" onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Our Bitcoin Address</Label>
                    <div className="flex items-center gap-2">
                      <Input readOnly value={CRYPTO_ADDRESS} />
                      <Button type="button" size="icon" variant="ghost" onClick={() => copyToClipboard(CRYPTO_ADDRESS)}>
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
          <TabsContent value="upi">
            <Card>
              <CardHeader>
                <CardTitle className="font-science-gothic text-2xl">Pay with UPI</CardTitle>
                <CardDescription>Use any UPI app to send money to our UPI ID.</CardDescription>
              </CardHeader>
              <CardContent>
                <form id="upi-form" onSubmit={handleFormSubmit} className="space-y-4">
                   <div className="space-y-2">
                    <Label>Our UPI ID</Label>
                     <div className="flex items-center gap-2">
                      <Input readOnly value={UPI_ID} />
                      <Button type="button" size="icon" variant="ghost" onClick={() => copyToClipboard(UPI_ID)}>
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="upi-amount">Amount (INR)</Label>
                    <Input id="upi-amount" name="amount" type="number" placeholder="e.g., 5000" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="upi-proof">Upload your payment proof</Label>
                    <Input id="upi-proof" name="proof" type="file" required className="file:text-foreground" accept="image/*" onChange={(e) => handleFileChange(e, setUpiProofPreview)} />
                  </div>
                  <Button type="submit" className="w-full">Submit</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
           <TabsContent value="flipkart">
            <Card>
              <CardHeader>
                <CardTitle className="font-science-gothic text-2xl">Flipkart Gift Card</CardTitle>
                <CardDescription>Redeem a Flipkart gift card for balance.</CardDescription>
              </CardHeader>
              <CardContent>
                <form id="flipkart-form" onSubmit={handleFormSubmit} className="space-y-4">
                   <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Please upload a clear screenshot of the Flipkart Gift Card details (card number and PIN).</p>
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="flipkart-amount">Amount (INR)</Label>
                    <Input id="flipkart-amount" name="amount" type="number" placeholder="e.g., 1000" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="flipkart-proof">Upload Gift Card Screenshot</Label>
                    <Input id="flipkart-proof" name="proof" type="file" required className="file:text-foreground" accept="image/*" onChange={(e) => handleFileChange(e, setFlipkartProofPreview)} />
                  </div>
                  <Button type="submit" className="w-full">Submit</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <AlertDialog open={showTermsDialog} onOpenChange={setShowTermsDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Terms and Conditions</AlertDialogTitle>
            <AlertDialogDescription asChild>
                <ScrollArea className="max-h-[40vh] pr-6">
                    <div className="text-sm text-muted-foreground space-y-4">
                        <ol className="list-decimal list-outside space-y-2 pl-4">
                            <li>
                                By purchasing a course from Falence.cc, you acknowledge that you are acquiring a legitimate Career Course (cc) and that no illegal or unauthorized content is provided.
                            </li>
                            <li>
                                All purchases are made with full awareness and consent. We are committed to transparency and will not provide misleading or unlawful services.
                            </li>
                            <li>
                                Please be aware that all sales are final, and refunds are not available once a payment is completed. Any attempt to request a refund may result in appropriate actions, and we reserve the right to enforce such measures.
                            </li>
                            <li>
                                By proceeding with your purchase, you explicitly agree to these terms and conditions.
                            </li>
                        </ol>
                    </div>
                </ScrollArea>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={proceedWithSubmission}>Agree & Proceed</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

    
