'use client';
import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useDoc, useFirestore } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { Skeleton } from '../ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { AlertCircle } from 'lucide-react';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export function MaintenanceMode() {
  const db = useFirestore();
  const {
    data: maintenanceData,
    loading,
    error,
  } = useDoc<{ isMaintenanceMode: boolean }>('admin_panel', 'maintenance');

  const isMaintenanceMode = maintenanceData?.isMaintenanceMode ?? false;

  const handleToggle = async (checked: boolean) => {
    const maintenanceRef = doc(db, 'admin_panel/maintenance');
    const data = { isMaintenanceMode: checked };
    
    setDoc(maintenanceRef, data, { merge: true }).catch(async (serverError) => {
        const permissionError = new FirestorePermissionError({
            path: maintenanceRef.path,
            operation: 'update',
            requestResourceData: data,
        });
        errorEmitter.emit('permission-error', permissionError);
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Maintenance Mode</CardTitle>
        <CardDescription>
          Enable this to show a maintenance page to all non-admin users. Admins
          will still be able to access the site.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <Skeleton className="h-6 w-12" />
              <Skeleton className="h-6 w-48" />
            </div>
            <Skeleton className="h-4 w-full" />
          </div>
        ) : error ? (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error Loading Status</AlertTitle>
            <AlertDescription>
              Could not load maintenance mode status. This might be due to a
              network issue or Firestore security rules.
            </AlertDescription>
          </Alert>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Switch
                id="maintenance-mode"
                checked={isMaintenanceMode}
                onCheckedChange={handleToggle}
              />
              <Label htmlFor="maintenance-mode" className="text-lg">
                Maintenance Mode is {isMaintenanceMode ? 'ON' : 'OFF'}
              </Label>
            </div>
            <p className="text-sm text-muted-foreground">
              {isMaintenanceMode
                ? 'The site is currently closed to the public.'
                : 'The site is live and accessible to everyone.'}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
