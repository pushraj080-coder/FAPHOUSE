'use client';
import { useDoc } from '@/firebase';
import { useAuth } from '@/hooks/use-auth';
import { usePathname, redirect } from 'next/navigation';
import { useEffect } from 'react';
import { Skeleton } from './ui/skeleton';
import MaintenancePage from '@/app/maintenance/page';

export function AppGate({ children }: { children: React.ReactNode }) {
  const { data: maintenanceData, loading } = useDoc<{
    isMaintenanceMode: boolean;
  }>('admin_panel', 'maintenance');
  const { user } = useAuth();
  const pathname = usePathname();

  const isMaintenanceMode = maintenanceData?.isMaintenanceMode ?? false;

  useEffect(() => {
    if (isMaintenanceMode && user && !user.isAdmin) {
      if (pathname !== '/maintenance') {
        redirect('/maintenance');
      }
    } else if (!isMaintenanceMode && pathname === '/maintenance') {
      redirect('/');
    }
  }, [isMaintenanceMode, user, pathname]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Skeleton className="h-16 w-16 rounded-full" />
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-6 w-64" />
        </div>
      </div>
    );
  }

  if (isMaintenanceMode && !user?.isAdmin) {
    return <MaintenancePage />;
  }

  return <>{children}</>;
}
