'use client';
import { useAuth } from '@/hooks/use-auth.tsx';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

export default function ProfilePage() {
  const { user, updateUser, loading } = useAuth();
  const { toast } = useToast();
  
  // Use a key to force re-render of the form when the user data changes
  // This avoids complex state synchronization
  const [formKey, setFormKey] = useState(Date.now());

  if (loading) {
    return (
      <main className="container mx-auto px-4 py-8">
        <p>Loading profile...</p>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="container mx-auto px-4 py-8">
        <p>Please log in to view your profile.</p>
      </main>
    );
  }

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const newAvatarUrl = event.target?.result as string;
        updateUser({ avatarUrl: newAvatarUrl });
        toast({
          title: 'Avatar Updated!',
          description: 'Your new profile picture has been saved.',
        });
        setFormKey(Date.now()); // Re-mount the form to show new data
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleSaveChanges = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const bio = formData.get('bio') as string;

    updateUser({ name, bio });

    toast({
      title: 'Profile Updated!',
      description: 'Your changes have been saved successfully.',
    });
    setFormKey(Date.now()); // Re-mount the form to show new data
  };

  return (
    <>
      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <Card>
          <CardHeader>
            <div className="flex items-center space-x-4">
              <Avatar className="h-24 w-24 border-2 border-primary">
                <AvatarImage src={user.avatarUrl} alt={user.name} />
                <AvatarFallback className="text-3xl">{getInitials(user.name)}</AvatarFallback>
              </Avatar>
              <div className="space-y-1">
                <CardTitle className="text-3xl font-science-gothic text-primary">{user.name}</CardTitle>
                <CardDescription>{user.email}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <form key={formKey} onSubmit={handleSaveChanges} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" defaultValue={user.name} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="picture">Profile Picture</Label>
                <Input id="picture" type="file" onChange={handleImageChange} className="file:text-foreground" accept="image/*" />
                <p className="text-sm text-muted-foreground">Upload a new profile picture.</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  name="bio"
                  defaultValue={user.bio}
                  placeholder="Tell us a little about yourself"
                  className="min-h-[100px]"
                />
              </div>
              <Button type="submit">Save Changes</Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
