'use client';
import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Bell, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

const initialNotifications = [
    {
        id: 1,
        title: "Payment Approved",
        description: "Your deposit of $100 has been approved.",
        date: "2 hours ago",
        read: false,
    },
    {
        id: 2,
        title: "New Card Opened",
        description: "You have opened Exclusive Card #5.",
        date: "1 day ago",
        read: false,
    },
    {
        id: 3,
        title: "Payment Rejected",
        description: "Your deposit of $50 has been rejected.",
        date: "3 days ago",
        read: true,
    }
]

export default function NotificationsPage() {
  const router = useRouter();
  const [notifications, setNotifications] = useState(initialNotifications);
  
  const handleNotificationClick = (id: number) => {
    setNotifications(prevNotifications => 
      prevNotifications.map(notification => 
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  return (
    <main className="container mx-auto px-4 py-8 max-w-2xl">
      <button onClick={() => router.back()} className="flex items-center text-3xl font-bold font-science-gothic text-primary mb-6 hover:text-primary-foreground transition-colors">
        <ArrowLeft className="mr-2 h-6 w-6" />
        Notifications
      </button>
       <Card>
        <CardContent className="p-0">
            <div className="space-y-4">
                {notifications.map((notification) => (
                    <div 
                      key={notification.id} 
                      className="p-4 border-b last:border-b-0 flex items-start gap-4 cursor-pointer hover:bg-muted/50 transition-colors"
                      onClick={() => handleNotificationClick(notification.id)}
                    >
                        <div className="mt-1">
                            <Bell className={`h-5 w-5 ${notification.read ? 'text-muted-foreground' : 'text-primary'}`} />
                        </div>
                        <div className="flex-1">
                            <p className={`font-semibold ${notification.read ? 'text-muted-foreground' : ''}`}>{notification.title}</p>
                            <p className={`text-sm ${notification.read ? 'text-muted-foreground' : 'text-foreground'}`}>{notification.description}</p>
                            <p className="text-xs text-muted-foreground mt-1">{notification.date}</p>
                        </div>
                         {!notification.read && <div className="h-2 w-2 rounded-full bg-primary mt-2"></div>}
                    </div>
                ))}
            </div>
        </CardContent>
       </Card>
    </main>
  );
}
