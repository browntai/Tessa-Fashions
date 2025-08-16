'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import type { ClothingItem, Sale } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Camera, FileImage, Loader2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { uploadImage } from '@/lib/services';

const formSchema = z.object({
  clothingItemId: z.string().min(1, 'Please select a dress.'),
  photoUrl: z.string().min(1, 'A photo is required.'),
  price: z.coerce.number().positive('Price must be a positive number.'),
});

type SaleFormValues = z.infer<typeof formSchema>;

interface SaleFormProps {
  clothingItems: ClothingItem[];
  onSubmit: (data: Omit<Sale, 'id' | 'date'>) => void;
  onSubmitted: () => void;
}

export function SaleForm({ clothingItems, onSubmit, onSubmitted }: SaleFormProps) {
  const { toast } = useToast();
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [formData, setFormData] = useState<SaleFormValues | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);

  const form = useForm<SaleFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      clothingItemId: '',
      photoUrl: '',
      price: 0,
    },
  });

  const photoUrl = form.watch('photoUrl');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        form.setValue('photoUrl', e.target?.result as string, { shouldValidate: true });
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
        form.setValue('photoUrl', dataUrl, { shouldValidate: true });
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

  const handleFormSubmit = (data: SaleFormValues) => {
    setFormData(data);
    setIsAlertOpen(true);
  };
  
  const handleConfirmPayment = async () => {
    if (formData) {
      setIsSubmitting(true);
      try {
        const uploadedPhotoUrl = await uploadImage(formData.photoUrl, 'sales');
        const finalData = { ...formData, photoUrl: uploadedPhotoUrl };
        onSubmit(finalData);
        toast({
          variant: 'success',
          title: 'Sale Recorded!',
          description: 'The new sale has been successfully added to the history.',
        });
        form.reset();
        setFormData(null);
        onSubmitted();
      } catch (error) {
         toast({
            variant: 'destructive',
            title: 'Upload Failed',
            description: 'There was a problem saving the sale. Please try again.'
        });
      } finally {
        setIsSubmitting(false);
      }
    }
  }

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="clothingItemId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Dress</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a dress to sell" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {clothingItems.map((item) => (
                      <SelectItem key={item.id} value={item.id}>
                        {item.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField control={form.control} name="photoUrl" render={() => (
              <FormItem>
                <FormLabel>Photo of Sold Dress</FormLabel>
                <FormControl>
                    <div className="w-full max-w-xs aspect-square rounded-md bg-muted flex items-center justify-center overflow-hidden">
                    {photoUrl ? (
                        <Image src={photoUrl} alt="Dress sold" width={400} height={400} className="object-cover w-full h-full" />
                    ) : (
                        <span className="text-muted-foreground text-sm">Photo Preview</span>
                    )}
                    </div>
                </FormControl>
                <div className="grid grid-cols-2 gap-2 mt-2 max-w-xs">
                    <Button type="button" variant="outline" asChild>
                        <label htmlFor="sale-file-upload" className="cursor-pointer">
                            <FileImage className="mr-2" /> Upload Photo
                            <Input id="sale-file-upload" type="file" accept="image/*" className="sr-only" onChange={handleFileChange} />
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
                <FormMessage />
              </FormItem>
          )} />

          <FormField
            control={form.control}
            name="price"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Selling Price</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="0.00" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={isSubmitting}>
             {isSubmitting ? <Loader2 className="animate-spin" /> : 'Process Payment & Record Sale'}
          </Button>
        </form>
      </Form>
      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="font-headline">Confirm Payment</AlertDialogTitle>
            <AlertDialogDescription>
              Please confirm that payment of Ksh{formData?.price.toFixed(2)} has been received from the buyer.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmPayment}>
              Confirm & Finalize Sale
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
