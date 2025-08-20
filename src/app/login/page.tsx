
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
import type { UserRole } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, UserCheck } from 'lucide-react';


export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [role, setRole] = useState<UserRole | ''>('');
  const [isLoading, setIsLoading] = useState(false);
  const [pendingMessage, setPendingMessage] = useState<string | null>(null);
  const [showRoleSelection, setShowRoleSelection] = useState(false);

  // Since firebase is removed, this page is not functional.
  // The logic has been removed to prevent crashing.

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    toast({ variant: 'destructive', title: 'Feature Not Available', description: 'Firebase has been disconnected.' });
    setIsLoading(false);
  }

  const handleRoleSelection = async () => {
    toast({ variant: 'destructive', title: 'Feature Not Available', description: 'Firebase has been disconnected.' });
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <TessaFashionsLogo className="w-16 h-16 text-primary animate-pulse" />
      </div>
    );
  }
  
  if (pendingMessage) {
    return (
        <main className="flex items-center justify-center min-h-screen p-4 bg-background">
             <Card className="w-full max-w-sm shadow-2xl">
                <CardHeader className="text-center">
                    <div className="mx-auto mb-4">
                        <TessaFashionsLogo className="w-16 h-16 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-3xl">Request Pending</CardTitle>
                </CardHeader>
                <CardContent>
                    <Alert>
                        <Terminal className="h-4 w-4" />
                        <AlertTitle>Heads up!</AlertTitle>
                        <AlertDescription>
                            {pendingMessage}
                        </AlertDescription>
                    </Alert>
                </CardContent>
                <CardFooter>
                    <Button variant="outline" className="w-full" onClick={() => setPendingMessage(null)}>
                        Back to Login
                    </Button>
                </CardFooter>
            </Card>
        </main>
    )
  }

  if (showRoleSelection) {
    return (
        <main className="flex items-center justify-center min-h-screen p-4 bg-background">
            <Card className="w-full max-w-sm shadow-2xl">
                <CardHeader className="text-center">
                    <div className="mx-auto mb-4">
                         <UserCheck className="w-16 h-16 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-3xl">One Last Step</CardTitle>
                    <CardDescription>Welcome! Please select a role to request access.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex flex-col space-y-1.5">
                        <Label htmlFor="role">Select Your Role</Label>
                        <Select onValueChange={(value) => setRole(value as UserRole)} value={role}>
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
                </CardContent>
                <CardFooter className="flex flex-col gap-2">
                    <Button className="w-full" onClick={handleRoleSelection} disabled={!role || isLoading}>
                        {isLoading ? 'Please wait...' : 'Request Access'}
                    </Button>
                     <Button variant="outline" className="w-full" onClick={() => setShowRoleSelection(false)}>
                        Cancel
                    </Button>
                </CardFooter>
            </Card>
      </main>
    )
  }

  return (
    <main className="flex items-center justify-center min-h-screen p-4 bg-background">
      <Card className="w-full max-w-sm shadow-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4">
            <TessaFashionsLogo className="w-16 h-16 text-primary" />
          </div>
          <CardTitle className="font-headline text-3xl">Welcome to Tessa Fashions</CardTitle>
          <CardDescription>Sign in to continue to your dashboard.</CardDescription>
        </CardHeader>
        <CardContent>
            <Button className="w-full" onClick={handleGoogleSignIn} disabled={isLoading}>
                 <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 21.2 173.4 58.2L337.5 152C300.9 123.1 262.1 112 248 112c-73.8 0-134.3 60.3-134.3 134.3s60.5 134.3 134.3 134.3c83.5 0 119.2-61.5 122.6-92.4H248v-65.4h239.5c1.4 9.3 2.5 19.1 2.5 29.8z"></path></svg>
                {isLoading ? 'Signing in...' : 'Sign in with Google'}
            </Button>
        </CardContent>
      </Card>
    </main>
  );
}
