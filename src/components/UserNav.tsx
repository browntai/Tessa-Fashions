
'use client';

import { useRouter } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { User, LogOut } from 'lucide-react';
import type { UserRole } from '@/lib/types';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { auth } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';


function capitalize(str: string) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).replace('-', ' ');
}

export function UserNav() {
  const router = useRouter();
  const { toast } = useToast();
  const [role, setRole] = useState<UserRole | null>(null);
  const [displayName, setDisplayName] = useState<string | null>(null);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [key, setKey] = useState(0);

  useEffect(() => {
    const savedRole = localStorage.getItem('userRole') as UserRole;
    const savedName = localStorage.getItem('displayName');
    const savedPhoto = localStorage.getItem('photoUrl');
    
    if (savedRole) {
      setRole(savedRole);
      setDisplayName(savedName);
      setPhotoUrl(savedPhoto);
    }

    const handleStorageChange = () => {
        const newName = localStorage.getItem('displayName');
        const newPhoto = localStorage.getItem('photoUrl');
        const newRole = localStorage.getItem('userRole') as UserRole | null;

        if (!newRole) { // Logged out
            setRole(null);
            setDisplayName(null);
            setPhotoUrl(null);
        } else {
            setDisplayName(newName);
            setPhotoUrl(newPhoto);
            setRole(newRole);
        }
        setKey(prev => prev + 1); // just to force re-render
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
        window.removeEventListener('storage', handleStorageChange);
    };

  }, []);

  const handleLogout = async () => {
    await auth.signOut();
    localStorage.clear();
    window.dispatchEvent(new Event('storage'));
    toast({ title: 'Logged Out', description: 'You have been successfully logged out.' });
    router.push('/login');
  };

  if (!role) {
    return null;
  }

  const userInitial = (displayName || role || 'U').charAt(0).toUpperCase();

  return (
    <DropdownMenu key={key}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          <Avatar className="h-9 w-9">
            <AvatarImage src={photoUrl || undefined} alt={displayName || 'User Avatar'} />
            <AvatarFallback className="bg-primary text-primary-foreground">{userInitial}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none font-headline">
                {displayName || capitalize(role)}
            </p>
            <p className="text-xs leading-none text-muted-foreground">
              {capitalize(role)} Role
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem asChild>
            <Link href="/profile">
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
            </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
