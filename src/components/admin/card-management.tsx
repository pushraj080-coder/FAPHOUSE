'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { UploadCloud, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAdminData } from '@/contexts/admin-data-context';

export function CardManagement() {
  const { toast } = useToast();
  const { addCard } = useAdminData();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (file: File | null) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      toast({
        title: 'Invalid File',
        description: 'Please upload an image file.',
        variant: 'destructive',
      });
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

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const title = formData.get('title') as string;
    const priceStr = formData.get('price') as string;
    const description = formData.get('description') as string;
    const imageHint = formData.get('imageHint') as string;

    if (!title || !priceStr || !description || !imagePreview) {
      toast({
        title: 'Incomplete Form',
        description: 'Please fill out all fields and upload an image.',
        variant: 'destructive',
      });
      return;
    }

    const priceUSD = parseFloat(priceStr);

    addCard({
      title,
      priceUSD,
      description,
      imageUrl: imagePreview,
      imageHint: imageHint || 'custom card'
    });

    toast({
      title: 'Card Added!',
      description: `The card "${title}" has been successfully added.`,
    });

    // Reset form
    e.currentTarget.reset();
    setImagePreview(null);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add New Card</CardTitle>
        <CardDescription>Add a new card to the marketplace.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Card Title</Label>
            <Input id="title" name="title" placeholder="e.g., Mystic Dragon" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="price">Price (USD)</Label>
            <Input id="price" name="price" type="number" placeholder="e.g., 99.99" required step="0.01" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" name="description" placeholder="A short description of the card." required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="imageHint">Image Hint</Label>
            <Input id="imageHint" name="imageHint" placeholder="e.g., abstract technology" />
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
                        htmlFor="dropzone-file"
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
                            <p className="text-xs text-muted-foreground">SVG, PNG, JPG or GIF</p>
                        </div>
                         <Input
                            id="dropzone-file"
                            type="file"
                            className="hidden"
                            accept="image/*"
                            onChange={(e) => handleFileChange(e.target.files ? e.target.files[0] : null)}
                        />
                    </Label>
                )}
            </div>
          </div>
          <Button type="submit" className="w-full">Add Card</Button>
        </form>
      </CardContent>
    </Card>
  );
}

    