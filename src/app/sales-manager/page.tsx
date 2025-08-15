
'use client';

import { useState, useEffect } from 'react';
import type { Sale, ClothingItem } from '@/lib/types';
import { SalesTable } from './components/SalesTable';
import { SaleForm } from './components/SaleForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { collection, addDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function SalesManagerDashboard() {
  const [sales, setSales] = useState<Sale[]>([]);
  const [clothingItems, setClothingItems] = useState<ClothingItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubSales = onSnapshot(collection(db, "sales"), (snapshot) => {
        const salesData = snapshot.docs.map(doc => {
            const data = doc.data();
            return {
                id: doc.id,
                ...data,
                date: data.date.toDate() 
            } as Sale;
        }).sort((a,b) => b.date.getTime() - a.date.getTime());
        setSales(salesData);
        if (isLoading) setIsLoading(false);
    });

    const unsubClothing = onSnapshot(collection(db, "clothing"), (snapshot) => {
        const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ClothingItem));
        setClothingItems(items);
    });

    return () => {
        unsubSales();
        unsubClothing();
    }
  }, [isLoading]);

  const handleAddSale = async (sale: Omit<Sale, 'id' | 'date'>) => {
    await addDoc(collection(db, 'sales'), {
        ...sale,
        date: serverTimestamp(),
    });
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
        <div className="md:col-span-2">
            <h2 className="text-2xl font-bold tracking-tight font-headline">Sales Dashboard</h2>
            <p className="text-muted-foreground">Record new sales and view sales history.</p>
        </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Record a New Sale</CardTitle>
          <CardDescription>Select a dress and enter the sale details.</CardDescription>
        </CardHeader>
        <CardContent>
          <SaleForm clothingItems={clothingItems} onSubmit={handleAddSale} />
        </CardContent>
      </Card>
      <div className="md:col-span-2">
        <SalesTable data={sales} clothingItems={clothingItems} isLoading={isLoading}/>
      </div>
    </div>
  );
}
