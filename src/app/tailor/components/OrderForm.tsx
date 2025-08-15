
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

const formSchema = z.object({
  materialDetails: z.string().min(10, 'Please provide detailed material information.'),
  designPhotoUrl: z.string().url('Please enter a valid photo URL.'),
  price: z.coerce.number().positive('Price must be a positive number.'),
});

type OrderFormValues = z.infer<typeof formSchema>;

interface OrderFormProps {
  onSubmit: (data: Omit<TailoredOrder, 'id' | 'date'>) => void;
}

export function OrderForm({ onSubmit }: OrderFormProps) {
    const { toast } = useToast();
    const form = useForm<OrderFormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            materialDetails: '',
            designPhotoUrl: 'https://placehold.co/600x800.png',
            price: 0,
        },
    });

  const handleFormSubmit = (data: OrderFormValues) => {
    onSubmit(data);
    toast({
        title: 'Order Recorded!',
        description: 'The new tailored order has been successfully saved.',
    });
    form.reset();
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
        <FormField
          control={form.control}
          name="designPhotoUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Design Photo URL</FormLabel>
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
              <FormLabel>Price</FormLabel>
              <FormControl>
                <Input type="number" placeholder="0.00" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">
          Record Order
        </Button>
      </form>
    </Form>
  );
}
