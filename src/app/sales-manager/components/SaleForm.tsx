'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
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
import type { ClothingItem, Sale } from '@/lib/types';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';

const formSchema = z.object({
  clothingItemId: z.string().min(1, 'Please select a dress.'),
  colorId: z.string().min(1, 'Please select a color.'),
  quantity: z.coerce.number().min(1, 'Quantity must be at least 1.'),
  price: z.coerce.number().positive('Price must be a positive number.'),
}).refine(data => data.quantity > 0, {
    message: 'Quantity must be greater than 0',
    path: ['quantity']
});

type SaleFormValues = z.infer<typeof formSchema>;

interface SaleFormProps {
  clothingItems: ClothingItem[];
  onSubmit: (data: Omit<Sale, 'id' | 'date' | 'photoUrl'>) => void;
}

export function SaleForm({ clothingItems, onSubmit }: SaleFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ClothingItem | null>(null);

  const form = useForm<SaleFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      clothingItemId: '',
      colorId: '',
      quantity: 1,
      price: 0,
    },
  });

  const handleDressChange = (itemId: string) => {
    form.setValue('clothingItemId', itemId);
    form.setValue('colorId', '');
    const item = clothingItems.find(i => i.id === itemId);
    setSelectedItem(item || null);
  }

  const selectedColorId = form.watch('colorId');
  const availableQuantity = selectedItem?.colors.find(c => c.id === selectedColorId)?.quantity || 0;

  const processSubmit = async (data: SaleFormValues) => {
    setIsSubmitting(true);
    await onSubmit(data);
    setIsSubmitting(false);
    form.reset();
    setSelectedItem(null);
  };

  return (
      <Form {...form}>
        <form onSubmit={form.handleSubmit(processSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="clothingItemId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Dress</FormLabel>
                <Select onValueChange={handleDressChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a dress to sell" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {clothingItems.map((item) => (
                      <SelectItem key={item.id} value={item.id}>
                        {item.name} (Stock: {item.totalStock ?? 0})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

         {selectedItem && (
            <FormField
                control={form.control}
                name="colorId"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Color</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} disabled={!selectedItem}>
                    <FormControl>
                        <SelectTrigger>
                        <SelectValue placeholder="Select a color" />
                        </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        {selectedItem.colors
                        .filter(c => c.quantity > 0)
                        .map((color) => (
                        <SelectItem key={color.id} value={color.id}>
                            {color.color} (Available: {color.quantity})
                        </SelectItem>
                        ))}
                    </SelectContent>
                    </Select>
                    <FormMessage />
                </FormItem>
                )}
            />
         )}

          <FormField
            control={form.control}
            name="quantity"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Quantity Sold</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="1" {...field} max={availableQuantity} />
                </FormControl>
                {availableQuantity > 0 && (
                    <FormDescription>
                        Max available for selected color: {availableQuantity}
                    </FormDescription>
                )}
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="price"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Total Selling Price</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="0.00" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full" disabled={isSubmitting}>
             {isSubmitting ? <Loader2 className="animate-spin" /> : 'Record Sale & Update Inventory'}
          </Button>
        </form>
      </Form>
  );
}
