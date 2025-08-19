'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useFieldArray, useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { ClothingItem } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Camera, FileImage, PlusCircle, Trash2, Loader2 } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useEffect, useRef, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Image from 'next/image';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { uploadImage } from '@/lib/services';

const colorSchema = z.object({
    id: z.string(),
    color: z.string().min(1, 'Color name is required.'),
    quantity: z.coerce.number().min(0, 'Quantity must be 0 or more.'),
});

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  description: z.string().min(10, 'Description is required.'),
  category: z.enum(['ready-made', 'tailored']),
  photoUrl: z.string().min(1, 'A photo is required.'),
  minPrice: z.coerce.number().min(0, 'Price cannot be negative.'),
  maxPrice: z.coerce.number().min(0, 'Price cannot be negative.'),
  colors: z.array(colorSchema),
  tags: z.array(z.string()),
}).refine(data => data.maxPrice >= data.minPrice, {
    message: "Max price cannot be less than min price.",
    path: ["maxPrice"],
});

type ClothingFormValues = z.infer<typeof formSchema>;

interface ClothingFormProps {
  onSubmit: (data: Omit<ClothingItem, 'id'> | ClothingItem) => void;
  initialData?: ClothingItem | null;
  onClose: () => void;
}

export function ClothingForm({ onSubmit, initialData, onClose }: ClothingFormProps) {
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ClothingFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: initialData?.name || '',
      description: initialData?.description || '',
      category: initialData?.category || 'ready-made',
      photoUrl: initialData?.photoUrl || '',
      minPrice: initialData?.minPrice || 0,
      maxPrice: initialData?.maxPrice || 0,
      colors: initialData?.colors || [],
      tags: initialData?.tags || [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'colors',
  });
  
  const tags = form.watch('tags');
  const photoUrl = form.watch('photoUrl');
  const colors = form.watch('colors');

  const handleTagsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTags = e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag !== '');
    form.setValue('tags', newTags, { shouldValidate: true });
  }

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
        // Stop camera stream when dialog is closed
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
            videoRef.current.srcObject = null;
        }
    }
  }, [isCameraOpen, toast]);

  const processSubmit = async (data: ClothingFormValues) => {
    setIsSubmitting(true);
    try {
        const uploadedPhotoUrl = await uploadImage(data.photoUrl, 'clothing-items');
        const totalStock = colors.reduce((sum, color) => sum + color.quantity, 0);

        const finalData = { 
            ...data, 
            photoUrl: uploadedPhotoUrl,
            ...(initialData?.id && { id: initialData.id }),
            totalStock: totalStock,
        };
        onSubmit(finalData as Omit<ClothingItem, 'id'> | ClothingItem);
    } catch (error) {
        toast({
            variant: 'destructive',
            title: 'Upload Failed',
            description: 'There was a problem uploading the image. Please try again.'
        });
    } finally {
        setIsSubmitting(false);
    }
  };
  
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(processSubmit)}>
        <ScrollArea className="h-[65vh]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-4">
              <div className="space-y-4">
                <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem><FormLabel>Dress Name</FormLabel><FormControl><Input placeholder="e.g., Summer Floral Sundress" {...field} /></FormControl><FormMessage /></FormItem>
                )} />

                <FormField control={form.control} name="description" render={({ field }) => (
                    <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea placeholder="Describe the dress..." {...field} rows={5} /></FormControl><FormMessage /></FormItem>
                )} />

                <FormField control={form.control} name="tags" render={() => (
                    <FormItem>
                      <FormLabel>Tags</FormLabel>
                       <FormControl>
                        <Input 
                          placeholder="e.g., summer, floral, casual" 
                          defaultValue={tags.join(', ')}
                          onChange={handleTagsChange}
                        />
                      </FormControl>
                      <FormDescription>
                        Enter tags separated by commas.
                      </FormDescription>
                      <div className="flex flex-wrap gap-2 pt-2">
                          {tags.map((tag, i) => (
                            <Badge key={i} variant="secondary">{tag}</Badge>
                          ))}
                      </div>
                      <FormMessage />
                    </FormItem>
                )} />
              </div>

              <div className="space-y-4">
                 <FormField control={form.control} name="photoUrl" render={() => (
                    <FormItem>
                      <FormLabel>Sample Photo</FormLabel>
                      <FormControl>
                         <div className="w-full max-w-sm aspect-square rounded-md bg-muted flex items-center justify-center overflow-hidden">
                           {photoUrl ? (
                             <Image src={photoUrl} alt="Dress sample" width={400} height={400} className="object-cover w-full h-full" />
                           ) : (
                             <span className="text-muted-foreground text-sm">Photo Preview</span>
                           )}
                         </div>
                      </FormControl>
                      <div className="grid grid-cols-2 gap-2 mt-2 max-w-sm">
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
                      <FormMessage />
                    </FormItem>
                )} />

                <FormField control={form.control} name="category" render={({ field }) => (
                    <FormItem><FormLabel>Category</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger></FormControl>
                        <SelectContent><SelectItem value="ready-made">Ready-Made</SelectItem><SelectItem value="tailored">Tailored</SelectItem></SelectContent>
                    </Select><FormMessage /></FormItem>
                )} />

                <div className="grid grid-cols-2 gap-4">
                    <FormField control={form.control} name="minPrice" render={({ field }) => (
                        <FormItem><FormLabel>Min Price (Ksh)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="maxPrice" render={({ field }) => (
                        <FormItem><FormLabel>Max Price (Ksh)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                </div>
                
                <div>
                  <FormLabel>Color & Quantity Options</FormLabel>
                   <div className="space-y-2 mt-2">
                        {fields.map((field, index) => (
                            <div key={field.id} className="flex items-center gap-2">
                                <FormField control={form.control} name={`colors.${index}.color`} render={({ field }) => (
                                    <FormItem className="flex-1"><FormControl><Input placeholder="Color name" {...field} /></FormControl></FormItem>
                                )} />
                                <FormField control={form.control} name={`colors.${index}.quantity`} render={({ field }) => (
                                    <FormItem><FormControl><Input type="number" placeholder="Qty" className="w-24" {...field} /></FormControl></FormItem>
                                )} />
                                <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        ))}
                    </div>
                    <Button type="button" variant="outline" size="sm" className="mt-2" onClick={() => append({ id: `c${Date.now()}`, color: '', quantity: 0 })}>
                        <PlusCircle className="mr-2 h-4 w-4" /> Add Color
                    </Button>
                </div>
              </div>
          </div>
        </ScrollArea>
        <div className="flex justify-end gap-2 p-4 border-t">
          <Button type="button" variant="ghost" onClick={onClose} disabled={isSubmitting}>Cancel</Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="animate-spin" /> : (initialData ? 'Update Dress' : 'Add Dress')}
          </Button>
        </div>
      </form>
    </Form>
  );
}
