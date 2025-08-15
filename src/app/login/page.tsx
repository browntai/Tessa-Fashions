
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { TessaFashionsLogo } from '@/components/TessaFashionsLogo';
import { Label } from '@/components/ui/label';
import { UserRole } from '@/lib/types';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { v4 as uuidv4 } from 'uuid';

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (userId) {
      const savedRole = localStorage.getItem('userRole');
      if (savedRole) {
        router.push(`/${savedRole}`);
      } else {
        // Data inconsistency, clear and stay on login
        localStorage.removeItem('userId');
        setIsLoading(false);
      }
    } else {
      setIsLoading(false);
    }
  }, [router]);

  const handleLogin = async () => {
    if (role) {
      setIsLoading(true);
      const userId = uuidv4();
      const userRef = doc(db, 'users', userId);
      
      const userRole = role as UserRole;
      const displayName = userRole.charAt(0).toUpperCase() + userRole.slice(1).replace('-', ' ');

      await setDoc(userRef, {
        id: userId,
        role: userRole,
        displayName: displayName,
        photoUrl: '',
        createdAt: new Date(),
      });
      
      localStorage.setItem('userId', userId);
      localStorage.setItem('userRole', userRole);
      localStorage.setItem('displayName', displayName);
      localStorage.setItem('photoUrl', '');

      router.push(`/${userRole}`);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        {/* You can add a spinner here */}
      </div>
    );
  }

  return (
    <main className="flex items-center justify-center min-h-screen p-4 bg-background">
      <Card className="w-full max-w-sm shadow-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4">
            <TessaFashionsLogo className="w-16 h-16 text-primary" />
          </div>
          <CardTitle className="font-headline text-3xl">Welcome to Tessa Fashions</CardTitle>
          <CardDescription>Select your role to sign in</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="role" className="font-body">Role</Label>
              <Select onValueChange={setRole} value={role}>
                <SelectTrigger id="role">
                  <SelectValue placeholder="Select a role..." />
                </SelectTrigger>
                <SelectContent position="popper">
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="sales-manager">Sales Manager</SelectItem>
                  <SelectItem value="tailor">Tailor</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full" onClick={handleLogin} disabled={!role || isLoading}>
            {isLoading ? 'Signing In...' : 'Sign In'}
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}
