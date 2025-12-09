
'use client';
import { useState } from "react";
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
import { useCurrency } from "@/contexts/currency-context";
import { MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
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
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { useAdminData } from "@/contexts/admin-data-context";
import type { User } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Switch } from "../ui/switch";
import { useAuth } from "@/hooks/use-auth";

export function UserManagementTable() {
  const { user: loggedInUser, updateUser: updateAuthUser } = useAuth();
  const { users, updateUser: updateAdminUser, deleteUser } = useAdminData();
  const { convertPrice } = useCurrency();
  const { toast } = useToast();
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deletingUser, setDeletingUser] = useState<User | null>(null);
  const [balanceAdjustment, setBalanceAdjustment] = useState(0);

  const openEditModal = (user: User) => {
    setEditingUser(user);
    setBalanceAdjustment(0);
  };

  const handleSaveChanges = () => {
    if (!editingUser) return;

    const newBalance = editingUser.balance + balanceAdjustment;

    if (newBalance < 0) {
      toast({
        title: "Invalid Balance",
        description: "User balance cannot be negative.",
        variant: "destructive",
      });
      return;
    }

    const updatedUser = {
      ...editingUser,
      balance: newBalance,
    };
    
    // Update the user in the admin data context
    updateAdminUser(updatedUser);

    // If the user being edited is the logged-in user, update the auth context as well
    if (loggedInUser && loggedInUser.id === updatedUser.id) {
        updateAuthUser(updatedUser);
    }


    toast({
      title: "User Updated",
      description: `${editingUser.name}'s profile has been successfully updated.`,
    });
    setEditingUser(null);
  };

  const handleDeleteUser = () => {
    if (!deletingUser) return;

    if (loggedInUser && loggedInUser.id === deletingUser.id) {
      toast({
        title: "Action Forbidden",
        description: "You cannot delete your own account from the admin panel.",
        variant: "destructive",
      });
      setDeletingUser(null);
      return;
    }

    deleteUser(deletingUser.id);
    toast({
      title: "User Deleted",
      description: `User ${deletingUser.name} has been permanently deleted.`,
    });
    setDeletingUser(null);
  };

  const toggleUserStatus = (user: User) => {
    const newStatus = user.status === 'active' ? 'blocked' : 'active';
    updateAdminUser({ ...user, status: newStatus });
    toast({
      title: `User ${newStatus === 'active' ? 'Unblocked' : 'Blocked'}`,
      description: `${user.name} has been ${newStatus}.`,
    });
  }

  const getStatusVariant = (status: User['status']) => {
    switch (status) {
      case 'active':
        return 'default';
      case 'blocked':
        return 'destructive';
      default:
        return 'secondary';
    }
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>User Management</CardTitle>
          <CardDescription>Manage your existing users.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Balance</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id} className={user.status === 'blocked' ? 'bg-muted/50' : ''}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{convertPrice(user.balance)}</TableCell>
                  <TableCell>{user.isAdmin ? "Admin" : "User"}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(user.status)}>{user.status}</Badge>
                  </TableCell>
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
                        <DropdownMenuItem onClick={() => openEditModal(user)}>Edit Balance</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        {user.status === 'active' ? (
                           <DropdownMenuItem onClick={() => toggleUserStatus(user)} className="focus:bg-red-500/10 focus:text-red-500">Block User</DropdownMenuItem>
                        ) : (
                           <DropdownMenuItem onClick={() => toggleUserStatus(user)}>Unblock User</DropdownMenuItem>
                        )}
                        <DropdownMenuItem onClick={() => setDeletingUser(user)} className="text-red-500 focus:bg-red-500/10 focus:text-red-500">Delete User</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={!!editingUser} onOpenChange={(isOpen) => !isOpen && setEditingUser(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit User: {editingUser?.name}</DialogTitle>
            <DialogDescription>
              Adjust balance for {editingUser?.email}.
            </DialogDescription>
          </DialogHeader>
          {editingUser && (
            <div className="grid gap-4 py-4">
               <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right">Current Balance</Label>
                <Input value={convertPrice(editingUser.balance)} disabled className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="balance-adjustment" className="text-right">
                  Adjust 
                </Label>
                <Input
                  id="balance-adjustment"
                  type="number"
                  value={balanceAdjustment}
                  onChange={(e) => setBalanceAdjustment(parseFloat(e.target.value) || 0)}
                  className="col-span-3"
                  placeholder="e.g. 50 or -20"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right">New Balance</Label>
                <Input value={convertPrice(editingUser.balance + balanceAdjustment)} disabled className="col-span-3" />
              </div>
               <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right">Status</Label>
                 <div className="col-span-3 flex items-center space-x-2">
                    <Switch
                        id="user-status-switch"
                        checked={editingUser.status === 'active'}
                        onCheckedChange={(checked) => {
                            setEditingUser(prev => prev ? { ...prev, status: checked ? 'active' : 'blocked' } : null);
                        }}
                    />
                    <Label htmlFor="user-status-switch">
                        {editingUser.status === 'active' ? 'Active' : 'Blocked'}
                    </Label>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingUser(null)}>Cancel</Button>
            <Button onClick={handleSaveChanges}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      <AlertDialog open={!!deletingUser} onOpenChange={(isOpen) => !isOpen && setDeletingUser(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the account for <span className="font-semibold">{deletingUser?.name}</span> and remove their data from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteUser} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
