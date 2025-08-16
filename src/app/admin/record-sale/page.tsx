'use client';

import { useState, useEffect } from 'react';
import type { Sale, ClothingItem } from '@/lib/types';
import { SaleForm } from '@/app/sales-manager/components/SaleForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { collection, onSnapshot, doc, runTransaction, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function RecordSalePage() {
  const [clothingItems, setClothingItems] = useState<ClothingItem[]>([]);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const unsubClothing = onSnapshot(collection(db, "clothing"), (snapshot) => {
        const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ClothingItem));
        setClothingItems(items);
    });

    return () => {
        unsubClothing();
    }
  }, []);

  const handleAddSale = async (saleData: Omit<Sale, 'id' | 'date'>) => {
    const clothingItemRef = doc(db, 'clothing', saleData.clothingItemId);

    try {
        await runTransaction(db, async (transaction) => {
            const clothingItemDoc = await transaction.get(clothingItemRef);
            if (!clothingItemDoc.exists()) {
                throw new Error("Dress not found!");
            }

            const currentData = clothingItemDoc.data() as ClothingItem;
            const colorIndex = currentData.colors.findIndex(c => c.id === saleData.colorId);

            if (colorIndex === -1) {
                throw new Error("Color not found!");
            }

            const newQuantity = currentData.colors[colorIndex].quantity - saleData.quantity;
            if (newQuantity < 0) {
                throw new Error("Not enough stock for this color!");
            }

            const newColors = [...currentData.colors];
            newColors[colorIndex] = { ...newColors[colorIndex], quantity: newQuantity };
            
            const newTotalStock = newColors.reduce((sum, color) => sum + color.quantity, 0);

            // Update the clothing item document
            transaction.update(clothingItemRef, { 
                colors: newColors,
                totalStock: newTotalStock
            });

            // Create the new sale document
            const saleRef = doc(collection(db, 'sales'));
            transaction.set(saleRef, {
                ...saleData,
                date: serverTimestamp()
            });
        });

        toast({
            variant: 'success',
            title: 'Sale Recorded!',
            description: 'The new sale has been successfully added and inventory updated.',
        });
        router.push('/admin/sales');

    } catch (error: any) {
        console.error("Sale transaction failed: ", error);
        toast({
            variant: 'destructive',
            title: 'Sale Failed',
            description: error.message || 'There was a problem recording the sale.',
        });
    }
  };

  return (
    <div>
        <Card>
            <CardHeader>
            <CardTitle className="font-headline">Record a New Sale</CardTitle>
            <CardDescription>Select a dress, color, and quantity to record a sale. Inventory will be updated automatically.</CardDescription>
            </CardHeader>
            <CardContent>
            <SaleForm 
              clothingItems={clothingItems.filter(item => (item.totalStock ?? 0) > 0)} 
              onSubmit={handleAddSale} 
            />
            </CardContent>
        </Card>
    </div>
  );
}
