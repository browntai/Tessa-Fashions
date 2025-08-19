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
import { Switch } from '@/components/ui/switch';

const formSchema = z.object({
  clothingItemId: z.string().min(1, 'Please select a dress.'),
  colorId: z.string().min(1, 'Please select a color.'),
  quantity: z.coerce.number().min(1, 'Quantity must be at least 1.'),
  price: z.coerce.number().positive('Price must be a positive number.'),
  isDeposit: z.boolean().default(false),
  depositAmount: z.coerce.number().optional(),
}).refine(data => {
    if (data.isDeposit) {
        return data.depositAmount && data.depositAmount > 0;
    }
    return true;
}, {
    message: 'Deposit amount must be a positive number.',
    path: ['depositAmount']
}).refine(data => {
    if (data.isDeposit && data.depositAmount) {
        return data.depositAmount < data.price;
    }
    return true;
}, {
    message: 'Deposit cannot be more than the total price.',
    path: ['depositAmount']
});

type SaleFormValues = z.infer<typeof formSchema>;

interface SaleFormProps {
  clothingItems: ClothingItem[];
  onSubmit: (data: Omit<Sale, 'id' | 'date'>) => void;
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
      isDeposit: false,
      depositAmount: 0,
    },
  });

  const isDeposit = form.watch('isDeposit');

  const handleDressChange = (itemId: string) => {
    form.setValue('clothingItemId', itemId);
    form.setValue('colorId', '');
    const item = clothingItems.find(i => i.id === itemId);
    if(item) {
        setSelectedItem(item);
        form.setValue('price', item.maxPrice); // Default to max price
    } else {
        setSelectedItem(null);
    }
  }

  const selectedColorId = form.watch('colorId');
  const availableQuantity = selectedItem?.colors.find(c => c.id === selectedColorId)?.quantity || 0;

  const processSubmit = async (data: SaleFormValues) => {
    setIsSubmitting(true);
    const finalSaleData: Omit<Sale, 'id' | 'date'> = {
        clothingItemId: data.clothingItemId,
        colorId: data.colorId,
        quantity: data.quantity,
        price: data.price,
        status: data.isDeposit ? 'deposit' : 'completed',
        ...(data.isDeposit && { depositAmount: data.depositAmount }),
    };
    await onSubmit(finalSaleData);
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
                 <FormDescription>
                    {selectedItem && `Price Range: Ksh${selectedItem.minPrice} - Ksh${selectedItem.maxPrice}`}
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="isDeposit"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                <div className="space-y-0.5">
                  <FormLabel>Record as Deposit</FormLabel>
                  <FormDescription>
                    Enable if the customer is paying a deposit.
                  </FormDescription>
                </div>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
              </FormItem>
            )}
          />
        
          {isDeposit && (
             <FormField
                control={form.control}
                name="depositAmount"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Deposit Amount</FormLabel>
                    <FormControl>
                    <Input type="number" placeholder="Amount paid" {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />
          )}


          <Button type="submit" className="w-full" disabled={isSubmitting}>
             {isSubmitting ? <Loader2 className="animate-spin" /> : 'Record Sale & Update Inventory'}
          </Button>
        </form>
      </Form>
  );
}
