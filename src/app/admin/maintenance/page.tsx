'use client';
import { Button } from '@/components/ui/button';
import { MaintenanceMode } from '@/components/admin/maintenance-mode';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function MaintenanceSettingsPage() {
  return (
    <div className="flex-1 space-y-4 p-8 pt-6 flex justify-center">
        <div className='w-full max-w-2xl'>
            <div className="flex items-center space-x-2 mb-4">
                <Button variant="ghost" size="icon" asChild>
                <Link href="/admin">
                    <ArrowLeft className="h-4 w-4" />
                </Link>
                </Button>
                <h2 className="text-3xl font-bold tracking-tight">
                    Maintenance Mode
                </h2>
            </div>
            <MaintenanceMode />
        </div>
    </div>
  );
}
