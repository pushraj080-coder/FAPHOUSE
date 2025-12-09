'use client';
import { Button } from '@/components/ui/button';
import { CardManagementTable } from '@/components/admin/card-management-table';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CardManagementListPage() {
  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center space-x-2">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/admin">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <h2 className="text-3xl font-bold tracking-tight">
          Card Management
        </h2>
      </div>
      <CardManagementTable />
    </div>
  );
}
