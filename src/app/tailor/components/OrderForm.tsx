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
import { Textarea } from '@/components/ui/textarea';
import type { TailoredOrder } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { useEffect, useRef, useState } from 'react';
import { Camera, FileImage, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { uploadImage } from '@/lib/services';

const formSchema = z.object({
  materialDetails: z.string().min(10, 'Please provide detailed material information.'),
  designPhotoUrl: z.string().min(1, 'A design photo is required.'),
  price: z.coerce.number().positive('Price must be a positive number.'),
});

type OrderFormValues = z.infer<typeof formSchema>;

interface OrderFormProps {
  onSubmit: (data: Omit<TailoredOrder, 'id' | 'date'>) => void;
}

export function OrderForm({ onSubmit }: OrderFormProps) {
    const { toast } = useToast();
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isCameraOpen, setIsCameraOpen] = useState(false);
    const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const form = useForm<OrderFormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            materialDetails: '',
            designPhotoUrl: '',
            price: 0,
        },
    });

    const photoUrl = form.watch('designPhotoUrl');

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            form.setValue('designPhotoUrl', e.target?.result as string, { shouldValidate: true });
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
            form.setValue('designPhotoUrl', dataUrl, { shouldValidate: true });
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

  const handleFormSubmit = async (data: OrderFormValues) => {
    setIsSubmitting(true);
    try {
        const uploadedPhotoUrl = await uploadImage(data.designPhotoUrl, 'tailored-orders');
        const finalData = { ...data, designPhotoUrl: uploadedPhotoUrl };
        onSubmit(finalData);
        toast({
            variant: 'success',
            title: 'Order Recorded!',
            description: 'The new tailored order has been successfully saved.',
        });
        form.reset();
    } catch (error) {
        toast({
            variant: 'destructive',
            title: 'Upload Failed',
            description: 'There was a problem saving the order. Please try again.'
        });
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="materialDetails"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Material Details</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="e.g., French lace, silk lining, pearl beads..."
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField control={form.control} name="designPhotoUrl" render={() => (
            <FormItem>
                <FormLabel>Design Photo</FormLabel>
                <FormControl>
                    <div className="w-full max-w-xs aspect-square rounded-md bg-muted flex items-center justify-center overflow-hidden">
                    {photoUrl ? (
                        <Image src={photoUrl} alt="Design" width={400} height={400} className="object-cover w-full h-full" />
                    ) : (
                        <span className="text-muted-foreground text-sm">Photo Preview</span>
                    )}
                    </div>
                </FormControl>
                <div className="grid grid-cols-2 gap-2 mt-2 max-w-xs">
                    <Button type="button" variant="outline" asChild>
                        <label htmlFor="tailor-file-upload" className="cursor-pointer">
                            <FileImage className="mr-2" /> Upload Photo
                            <Input id="tailor-file-upload" type="file" accept="image/*" className="sr-only" onChange={handleFileChange} />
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
              <FormLabel>Price</FormLabel>
              <FormControl>
                <Input type="number" placeholder="0.00" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 className="animate-spin" /> : 'Record Order'}
        </Button>
      </form>
    </Form>
  );
}
