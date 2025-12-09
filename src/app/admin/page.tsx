'use client';
import { redirect } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth.tsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, CreditCard, DollarSign, LifeBuoy, Wrench, UserCog, ClipboardCheck, LayoutGrid, Settings } from 'lucide-react';
import Link from 'next/link';

const Page = () => {
  const { user } = useAuth();

  if (!user?.isAdmin) {
    redirect('/');
  }

  return (
    <>
      <div className="flex-1 space-y-4 p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <Link href="/">
            <h2 className="text-3xl font-bold tracking-tight hover:text-primary transition-colors">
              Admin Dashboard
            </h2>
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,254</div>
              <p className="text-xs text-green-500">+20.1% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+2350</div>
              <p className="text-xs text-green-500">+180.1% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Deposits</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$12,234.00</div>
              <p className="text-xs text-green-500">+19% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Open Support Tickets</CardTitle>
              <LifeBuoy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+5</div>
              <p className="text-xs text-green-500">+1 since last hour</p>
            </CardContent>
          </Card>
        </div>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-8">
            <Link href="/admin/users">
              <Card className="hover:border-primary transition-colors">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <UserCog /> User Management
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">View and manage all registered users.</p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/admin/work">
              <Card className="hover:border-primary transition-colors">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Wrench /> Add New Card
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Add new cards to the marketplace.</p>
                </CardContent>
              </Card>
            </Link>
             <Link href="/admin/payment-confirmation">
              <Card className="hover:border-primary transition-colors">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ClipboardCheck /> Payment Confirmation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Approve or reject user deposits.</p>
                </CardContent>
              </Card>
            </Link>
             <Link href="/admin/cards">
              <Card className="hover:border-primary transition-colors">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <LayoutGrid /> Card Management
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">View and edit existing cards.</p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/admin/maintenance">
              <Card className="hover:border-primary transition-colors">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings /> Maintenance Mode
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Temporarily take the site offline.</p>
                </CardContent>
              </Card>
            </Link>
        </div>
      </div>
    </>
  );
};

export default Page;
