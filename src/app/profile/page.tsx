
'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { User } from 'lucide-react';
import type { UserRole } from '@/lib/types';
import { AppLayout } from '@/components/AppLayout';
import { Skeleton } from '@/components/ui/skeleton';

function capitalize(str: string) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).replace('-', ' ');
}

export default function ProfilePage() {
  const [role, setRole] = useState<UserRole | null>(null);

  useEffect(() => {
    const savedRole = localStorage.getItem('userRole') as UserRole;
    if (savedRole) {
      setRole(savedRole);
    }
  }, []);

  if (!role) {
    return (
      <div className="flex justify-center items-center h-full">
         <div className="space-y-4 w-full max-w-md">
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-8 w-1/2" />
        </div>
      </div>
    );
  }

  return (
    <AppLayout role={role}>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight font-headline">User Profile</h2>
          <p className="text-muted-foreground">View your account details.</p>
        </div>
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-primary/10 text-primary">
                <User className="w-8 h-8" />
              </div>
              <div>
                <CardTitle className="font-headline text-2xl">Your Profile</CardTitle>
                <CardDescription>Details about your role.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
                <div className="flex flex-col">
                    <span className="text-sm font-medium text-muted-foreground">Role</span>
                    <span className="text-lg font-semibold">{capitalize(role)}</span>
                </div>
                 <div className="flex flex-col">
                    <span className="text-sm font-medium text-muted-foreground">Permissions</span>
                    <span className="text-lg font-semibold">
                        {role === 'admin' && 'Full access to all features.'}
                        {role === 'sales-manager' && 'Access to sales dashboard and recording sales.'}
                        {role === 'tailor' && 'Access to tailor dashboard and recording orders.'}
                    </span>
                </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
