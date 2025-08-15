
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
import { UserRole, UserProfile } from '@/lib/types';
import { doc, getDoc, setDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { v4 as uuidv4 } from 'uuid';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';


export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [role, setRole] = useState<UserRole | ''>('');
  const [displayName, setDisplayName] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [pendingMessage, setPendingMessage] = useState<string | null>(null);

  // Check for existing session on mount
  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    if (storedUserId) {
      const checkUser = async () => {
        const userRef = doc(db, 'users', storedUserId);
        const userSnap = await getDoc(userRef);
        if (userSnap.exists()) {
          const user = userSnap.data() as UserProfile;
          if (user.status === 'active') {
            router.push(`/${user.role}`);
          } else {
            // User is no longer active, clear local storage
            localStorage.clear();
            setIsLoading(false);
          }
        } else {
           localStorage.clear();
           setIsLoading(false);
        }
      }
      checkUser();
    } else {
        setIsLoading(false);
    }
  }, [router]);

  const handleLogin = async () => {
    if (!displayName) {
        toast({ variant: 'destructive', title: "Display Name is required."});
        return;
    }

    setIsLoading(true);
    
    // Check if user with this display name already exists
    const usersRef = collection(db, "users");
    const q = query(usersRef, where("displayName", "==", displayName));
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
        // User exists, attempt to log in
        const existingUser = querySnapshot.docs[0].data() as UserProfile;
        
        switch (existingUser.status) {
            case 'active':
                localStorage.setItem('userId', existingUser.id);
                localStorage.setItem('userRole', existingUser.role);
                localStorage.setItem('displayName', existingUser.displayName);
                localStorage.setItem('photoUrl', existingUser.photoUrl || '');
                window.dispatchEvent(new Event('storage'));
                router.push(`/${existingUser.role}`);
                break;
            case 'pending':
                setPendingMessage("Your account is still pending approval. Please contact an administrator.");
                setIsLoading(false);
                break;
            case 'inactive':
                 setPendingMessage("Your account has been deactivated. Please contact an administrator.");
                 setIsLoading(false);
                break;
        }

    } else {
        // New user, check if a role is selected
        if (!role) {
            toast({ variant: 'destructive', title: "Please select a role to request access." });
            setIsLoading(false);
            return;
        }

        // Create new user with pending status
        const newUserId = uuidv4();
        const userRef = doc(db, 'users', newUserId);
      
        await setDoc(userRef, {
            id: newUserId,
            role: role,
            displayName: displayName,
            photoUrl: '',
            createdAt: new Date(),
            status: 'pending',
        });

        setPendingMessage("Your access request has been sent. An administrator will review it shortly.");
        setIsLoading(false);
    }
  };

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

  return (
    <main className="flex items-center justify-center min-h-screen p-4 bg-background">
      <Card className="w-full max-w-sm shadow-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4">
            <TessaFashionsLogo className="w-16 h-16 text-primary" />
          </div>
          <CardTitle className="font-headline text-3xl">Welcome to Tessa Fashions</CardTitle>
          <CardDescription>Enter your name to sign in or request access.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="displayName">Your Name</Label>
              <Input 
                id="displayName" 
                placeholder="e.g., Jane Doe" 
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
              />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="role">Role (for new users)</Label>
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
        <CardFooter>
          <Button className="w-full" onClick={handleLogin} disabled={!displayName || isLoading}>
            {isLoading ? 'Please wait...' : 'Sign In / Request Access'}
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}
