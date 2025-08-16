'use client';

import { useState, useEffect } from 'react';
import type { Sale, ClothingItem } from '@/lib/types';
import { SaleForm } from '../components/SaleForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { collection, addDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useRouter } from 'next/navigation';

export default function RecordSalePage() {
  const [clothingItems, setClothingItems] = useState<ClothingItem[]>([]);
  const router = useRouter();

  useEffect(() => {
    const unsubClothing = onSnapshot(collection(db, "clothing"), (snapshot) => {
        const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ClothingItem));
        setClothingItems(items);
    });

    return () => {
        unsubClothing();
    }
  }, []);

  const handleAddSale = async (sale: Omit<Sale, 'id' | 'date'>) => {
    await addDoc(collection(db, 'sales'), {
        ...sale,
        date: serverTimestamp(),
    });
  };

  const handleSaleSubmitted = () => {
    router.push('/sales-manager');
  }

  return (
    <div>
        <Card>
            <CardHeader>
            <CardTitle className="font-headline">Record a New Sale</CardTitle>
            <CardDescription>Select a dress and enter the sale details.</CardDescription>
            </CardHeader>
            <CardContent>
            <SaleForm 
              clothingItems={clothingItems} 
              onSubmit={handleAddSale} 
              onSubmitted={handleSaleSubmitted}
            />
            </CardContent>
        </Card>
    </div>
  );
}
