'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { PaymentRequest } from "@/lib/types";
import { useCurrency } from "@/contexts/currency-context";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { Check, X } from 'lucide-react';
import { useAdminData } from '@/contexts/admin-data-context';
import { ClientFormattedDate } from '@/components/client-formatted-date';

export function PaymentConfirmationTable() {
  const { requests, updateRequest, approveRequest, addNotification } = useAdminData();
  const { convertPrice } = useCurrency();
  const { toast } = useToast();

  const handleApprove = (id: string) => {
    approveRequest(id);
    toast({
      title: `Request approved`,
      description: `The payment request has been approved and the user's balance has been updated.`,
    });
  };

  const handleReject = (id: string) => {
    const request = requests.find(r => r.id === id);
    if(request) {
      updateRequest({ ...request, status: 'rejected' });
      addNotification({
        userId: request.user.id,
        title: 'Payment Rejected',
        description: `Your deposit of $${request.amount.toFixed(2)} was rejected.`,
      });
       toast({
        title: `Payment Failed`,
        description: `The payment request has been rejected.`,
        variant: "destructive"
      });
    }
  };

  const getStatusVariant = (status: PaymentRequest['status']) => {
    switch (status) {
      case 'approved':
        return 'default';
      case 'rejected':
        return 'destructive';
      case 'pending':
      default:
        return 'secondary';
    }
  };
  
  const pendingRequests = requests.filter(r => r.status === 'pending');

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pending Requests</CardTitle>
        <CardDescription>Review and process pending deposit requests.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pendingRequests.length > 0 ? (
              pendingRequests.map((request) => (
                <TableRow key={request.id}>
                  <TableCell className="font-medium">
                    <div>{request.user.name}</div>
                    <div className="text-sm text-muted-foreground">{request.user.email}</div>
                  </TableCell>
                  <TableCell>{convertPrice(request.amount)}</TableCell>
                  <TableCell>{request.type}</TableCell>
                  <TableCell>
                    <ClientFormattedDate date={request.date} />
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(request.status)}>{request.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" className="mr-2">View Proof</Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Payment Proof</DialogTitle>
                        </DialogHeader>
                        <div className="relative aspect-video">
                            <Image src={request.proofUrl} alt="Payment Proof" fill className="object-contain" />
                        </div>
                      </DialogContent>
                    </Dialog>
                     <Button
                      size="icon"
                      variant="outline"
                      className="mr-2 text-green-500 hover:bg-green-500/10"
                      onClick={() => handleApprove(request.id)}
                    >
                      <Check className="h-4 w-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="outline"
                      className="text-red-500 hover:bg-red-500/10"
                      onClick={() => handleReject(request.id)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="text-center">No pending requests.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
