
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
import { useState } from 'react';

const formSchema = z.object({
  clothingItemId: z.string().min(1, 'Please select a dress.'),
  photoUrl: z.string().url('Please enter a valid photo URL.'),
  price: z.coerce.number().positive('Price must be a positive number.'),
});

type SaleFormValues = z.infer<typeof formSchema>;

interface SaleFormProps {
  clothingItems: ClothingItem[];
  onSubmit: (data: Omit<Sale, 'id' | 'date'>) => void;
}

export function SaleForm({ clothingItems, onSubmit }: SaleFormProps) {
  const { toast } = useToast();
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [formData, setFormData] = useState<SaleFormValues | null>(null);

  const form = useForm<SaleFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      clothingItemId: '',
      photoUrl: 'https://placehold.co/600x800.png',
      price: 0,
    },
  });

  const handleFormSubmit = (data: SaleFormValues) => {
    setFormData(data);
    setIsAlertOpen(true);
  };
  
  const handleConfirmPayment = () => {
    if (formData) {
      onSubmit(formData);
      toast({
        title: 'Sale Recorded!',
        description: 'The new sale has been successfully added to the history.',
      });
      form.reset();
      setFormData(null);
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
          <FormField
            control={form.control}
            name="photoUrl"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Photo URL of Sold Dress</FormLabel>
                <FormControl>
                  <Input placeholder="https://..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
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
          <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
            Process Payment & Record Sale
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
