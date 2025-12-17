'use client';
import { useState } from 'react';
import Image from 'next/image';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useCurrency } from "@/contexts/currency-context";
import type { Card as CardType } from '@/lib/types';
import { MoreHorizontal, UploadCloud, X, ImageIcon } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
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
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { useAdminData } from '@/contexts/admin-data-context';

export function CardManagementTable() {
  const { cards, updateCard, deleteCard } = useAdminData();
  const { convertPrice } = useCurrency();
  const [editingCard, setEditingCard] = useState<CardType | null>(null);
  const [deletingCard, setDeletingCard] = useState<CardType | null>(null);
  const { toast } = useToast();

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleEditClick = (card: CardType) => {
    setEditingCard(card);
    setImagePreview(card.imageUrl);
  };

  const handleSaveChanges = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingCard) return;

    const formData = new FormData(e.currentTarget);
    const updatedTitle = formData.get('title') as string;
    const updatedPrice = parseFloat(formData.get('price') as string);
    const updatedDescription = formData.get('description') as string;
    const updatedImageHint = formData.get('imageHint') as string;

    updateCard({
      ...editingCard,
      title: updatedTitle,
      priceUSD: updatedPrice,
      description: updatedDescription,
      imageUrl: imagePreview || editingCard.imageUrl,
      imageHint: updatedImageHint || editingCard.imageHint,
    });

    setEditingCard(null);
    setImagePreview(null);
    toast({
      title: 'Card Updated!',
      description: 'The card details have been successfully saved.',
    });
  };
  
  const handleDeleteConfirm = () => {
    if (!deletingCard) return;
    deleteCard(deletingCard.id);
    toast({
      title: 'Card Deleted',
      description: `The card "${deletingCard.title}" has been deleted.`,
    });
    setDeletingCard(null);
  }

  const handleFileChange = (file: File | null) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileChange(e.dataTransfer.files[0]);
      e.dataTransfer.clearData();
    }
  };
  
  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  if (!cards || cards.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>All Cards</CardTitle>
          <CardDescription>View and manage all cards in the marketplace.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center p-8 text-muted-foreground">No cards found. Add one to get started!</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>All Cards</CardTitle>
          <CardDescription>View and manage all cards in the marketplace.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Image</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cards.map((card) => (
                <TableRow key={card.id}>
                  <TableCell>
                    <div className="relative h-10 w-16 rounded-md overflow-hidden bg-muted">
                      {card.imageUrl ? (
                        <Image src={card.imageUrl} alt={card.title} fill className="object-cover" />
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <ImageIcon className="h-5 w-5 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{card.title}</TableCell>
                  <TableCell>{convertPrice(card.priceUSD)}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => handleEditClick(card)}>Edit</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setDeletingCard(card)} className="text-red-500 focus:bg-red-500/10 focus:text-red-500">Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={!!editingCard} onOpenChange={(isOpen) => { if (!isOpen) { setEditingCard(null); setImagePreview(null); }}}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit Card</DialogTitle>
          </DialogHeader>
          {editingCard && (
            <form onSubmit={handleSaveChanges} className="space-y-4 max-h-[80vh] overflow-y-auto p-1 pr-4">
              <div className="space-y-2">
                <Label htmlFor="title">Card Title</Label>
                <Input id="title" name="title" defaultValue={editingCard.title} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Price (USD)</Label>
                <Input id="price" name="price" type="number" defaultValue={editingCard.priceUSD} required step="0.01" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" name="description" defaultValue={editingCard.description} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="imageHint">Image Hint</Label>
                <Input id="imageHint" name="imageHint" defaultValue={editingCard.imageHint} placeholder="e.g., abstract technology" />
                <p className="text-xs text-muted-foreground">Optional: Two keywords for AI image search.</p>
              </div>
              <div className="space-y-2">
                <Label>Card Image</Label>
                <div className="relative">
                  {imagePreview ? (
                     <div className="relative w-full h-48 rounded-lg overflow-hidden border">
                        <Image src={imagePreview} alt="Image preview" layout="fill" className="object-contain" />
                        <Button
                          type="button"
                          variant="destructive"
                          size="icon"
                          className="absolute top-2 right-2 h-6 w-6 z-10"
                          onClick={() => setImagePreview(null)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                    </div>
                  ) : (
                    <Label
                      htmlFor="dropzone-file-edit"
                      onDrop={handleDrop}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      className={cn(
                        'flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-muted transition-colors',
                        isDragging ? 'border-primary' : 'border-input'
                      )}
                    >
                      <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center">
                        <UploadCloud className="w-8 h-8 mb-4 text-muted-foreground" />
                        <p className="mb-2 text-sm text-muted-foreground">
                          <span className="font-semibold">Click to upload</span> or drag and drop
                        </p>
                      </div>
                      <Input
                        id="dropzone-file-edit"
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={(e) => handleFileChange(e.target.files ? e.target.files[0] : null)}
                      />
                    </Label>
                  )}
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                  <Button type="button" variant="outline" onClick={() => { setEditingCard(null); setImagePreview(null); }}>Cancel</Button>
                  <Button type="submit">Save Changes</Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
      
      <AlertDialog open={!!deletingCard} onOpenChange={(isOpen) => !isOpen && setDeletingUser(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the card <span className="font-semibold">{deletingCard?.title}</span>.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

    