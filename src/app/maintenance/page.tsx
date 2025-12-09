'use client';
import { Wrench } from 'lucide-react';

export default function MaintenancePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-center p-4">
      <Wrench className="h-20 w-20 text-primary animate-bounce" />
      <h1 className="mt-8 text-4xl font-bold font-headline text-primary">
        Under Maintenance
      </h1>
      <p className="mt-4 text-lg text-muted-foreground max-w-md">
        Our site is currently undergoing scheduled maintenance. We should be back
        online shortly. Thank you for your patience!
      </p>
    </div>
  );
}
