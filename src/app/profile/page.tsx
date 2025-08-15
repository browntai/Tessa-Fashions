
'use client';

import { useEffect, useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { User, LogOut, Camera, FileImage } from 'lucide-react';
import type { UserRole } from '@/lib/types';
import { AppLayout } from '@/components/AppLayout';
import { Skeleton } from '@/components/ui/skeleton';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Image from 'next/image';

function capitalize(str: string) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).replace('-', ' ');
}

export default function ProfilePage() {
  const router = useRouter();
  const { toast } = useToast();
  const [role, setRole] = useState<UserRole | null>(null);
  const [displayName, setDisplayName] = useState('');
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);


  useEffect(() => {
    const savedRole = localStorage.getItem('userRole') as UserRole;
    const savedName = localStorage.getItem('displayName') || '';
    const savedPhoto = localStorage.getItem('photoUrl');
    if (savedRole) {
      setRole(savedRole);
      setDisplayName(savedName);
      setPhotoUrl(savedPhoto);
      setIsLoading(false);
    } else {
      router.push('/login');
    }
  }, [router]);
  
  const handleSave = () => {
    localStorage.setItem('displayName', displayName);
    if (photoUrl) {
      localStorage.setItem('photoUrl', photoUrl);
    }
    toast({
        title: 'Profile Updated',
        description: 'Your profile details have been saved.',
    });
    // Force a reload of the UserNav component
    window.dispatchEvent(new Event('storage'));
  };

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    localStorage.removeItem('displayName');
    localStorage.removeItem('photoUrl');
    router.push('/login');
  };

   const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPhotoUrl(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTakePhoto = () => {
    if (videoRef.current && canvasRef.current) {
        const canvas = canvasRef.current;
        const video = videoRef.current;
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        canvas.getContext('2d')?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUrl = canvas.toDataURL('image/png');
        setPhotoUrl(dataUrl);
        setIsCameraOpen(false);
    }
  };

  useEffect(() => {
    if (isCameraOpen) {
      const getCameraPermission = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: true });
          setHasCameraPermission(true);
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (error) {
          console.error('Error accessing camera:', error);
          setHasCameraPermission(false);
          toast({
            variant: 'destructive',
            title: 'Camera Access Denied',
            description: 'Please enable camera permissions in your browser settings to use this app.',
          });
        }
      };
      getCameraPermission();
    } else {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
            videoRef.current.srcObject = null;
        }
    }
  }, [isCameraOpen, toast]);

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

  const userInitial = (displayName || role || 'U').charAt(0).toUpperCase();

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
               <Avatar className="w-16 h-16 text-3xl">
                  <AvatarImage src={photoUrl || undefined} alt={displayName} />
                  <AvatarFallback className="bg-primary text-primary-foreground">{userInitial}</AvatarFallback>
                </Avatar>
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
              <Label>Profile Photo</Label>
               <div className="flex items-center gap-4">
                 <div className="grid grid-cols-2 gap-2 max-w-sm">
                    <Button type="button" variant="outline" asChild>
                        <label htmlFor="file-upload" className="cursor-pointer">
                            <FileImage className="mr-2" /> Upload Photo
                            <Input id="file-upload" type="file" accept="image/*" className="sr-only" onChange={handleFileChange} />
                        </label>
                    </Button>
                      <Dialog open={isCameraOpen} onOpenChange={setIsCameraOpen}>
                      <DialogTrigger asChild>
                          <Button type="button" variant="outline">
                              <Camera className="mr-2" /> Take Photo
                          </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-lg">
                          <DialogHeader>
                              <DialogTitle>Take a Photo</DialogTitle>
                          </DialogHeader>
                          {hasCameraPermission === false && (
                                <Alert variant="destructive">
                                  <AlertTitle>Camera Access Required</AlertTitle>
                                  <AlertDescription>
                                      Please allow camera access to use this feature.
                                  </AlertDescription>
                              </Alert>
                          )}
                          <video ref={videoRef} className="w-full aspect-video rounded-md bg-muted" autoPlay muted />
                          <canvas ref={canvasRef} className="hidden" />
                          <Button onClick={handleTakePhoto} disabled={hasCameraPermission !== true}>
                              Capture
                          </Button>
                      </DialogContent>
                  </Dialog>
                </div>
              </div>
            </div>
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
