
'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { User, LogOut } from 'lucide-react';
import type { UserRole } from '@/lib/types';
import { AppLayout } from '@/components/AppLayout';
import { Skeleton } from '@/components/ui/skeleton';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

function capitalize(str: string) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).replace('-', ' ');
}

export default function ProfilePage() {
  const router = useRouter();
  const { toast } = useToast();
  const [role, setRole] = useState<UserRole | null>(null);
  const [displayName, setDisplayName] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedRole = localStorage.getItem('userRole') as UserRole;
    const savedName = localStorage.getItem('displayName') || '';
    if (savedRole) {
      setRole(savedRole);
      setDisplayName(savedName);
      setIsLoading(false);
    } else {
      router.push('/login');
    }
  }, [router]);
  
  const handleSave = () => {
    localStorage.setItem('displayName', displayName);
    toast({
        title: 'Profile Updated',
        description: 'Your display name has been saved.',
    });
  };

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    localStorage.removeItem('displayName');
    router.push('/login');
  };

  if (isLoading || !role) {
    return (
      <AppLayout role={(role || 'admin')}>
        <div className="flex justify-center items-center h-full">
            <div className="space-y-4 w-full max-w-md">
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-8 w-1/2" />
            </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout role={role}>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight font-headline">User Profile</h2>
          <p className="text-muted-foreground">Manage your account details and preferences.</p>
        </div>
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-primary/10 text-primary">
                <User className="w-8 h-8" />
              </div>
              <div>
                <CardTitle className="font-headline text-2xl">
                    {displayName || 'Your Profile'}
                </CardTitle>
                <CardDescription>View and edit your profile information.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
                <Label htmlFor="displayName">Display Name</Label>
                <Input 
                    id="displayName" 
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Enter your name"
                />
            </div>
            <div className="space-y-2">
                <Label>Role</Label>
                <p className="text-lg font-semibold">{capitalize(role)}</p>
            </div>
            <div className="space-y-2">
                <Label>Permissions</Label>
                <p className="text-muted-foreground">
                    {role === 'admin' && 'Full access to all features, including clothing inventory management and dashboard analytics.'}
                    {role === 'sales-manager' && 'Access to the sales dashboard for viewing history and recording new sales.'}
                    {role === 'tailor' && 'Access to the tailor dashboard for managing and recording custom orders.'}
                </p>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between border-t pt-6">
            <Button variant="outline" onClick={handleLogout}>
                <LogOut className="mr-2" />
                Log Out
            </Button>
            <Button onClick={handleSave}>Save Changes</Button>
          </CardFooter>
        </Card>
      </div>
    </AppLayout>
  );
}
