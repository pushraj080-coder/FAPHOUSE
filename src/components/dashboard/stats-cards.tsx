'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, Briefcase, Users, Star } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth.tsx';
import { useCurrency } from '@/contexts/currency-context';
import { cn } from '@/lib/utils';

export function StatsCards() {
  const { user } = useAuth();
  const { convertPrice } = useCurrency();

  const stats = [
    {
      title: 'Balance',
      value: user ? convertPrice(user.balance) : '$0.00',
      change: '+20.1% from last month',
      icon: <DollarSign className="h-4 w-4 text-muted-foreground" />,
    },
    {
      title: 'Total Cards Sold',
      value: '165,487',
      change: '+180.1% from last month',
      icon: <Briefcase className="h-4 w-4 text-muted-foreground" />,
    },
    {
      title: 'Active Clients',
      value: '2,365',
      change: '+19% from last month',
      icon: <Users className="h-4 w-4 text-muted-foreground" />,
    },
    {
      title: 'Satisfaction',
      value: '4.9/5',
      change: '+0.2 from last month',
      icon: <Star className="h-4 w-4 text-muted-foreground" />,
    },
  ];

  return (
    <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle
              className={cn(
                'text-sm font-medium',
                stat.title === 'Balance' && 'font-science-gothic text-base tracking-widest'
              )}
            >
              {stat.title}
            </CardTitle>
            {stat.icon}
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <div className="text-2xl font-display font-bold">{stat.value}</div>
            <p className="text-xs text-green-500">{stat.change}</p>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
