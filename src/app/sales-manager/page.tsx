
'use client';

import { useState, useEffect } from 'react';
import type { Sale, ClothingItem } from '@/lib/types';
import { SalesTable } from './components/SalesTable';
import { collection, onSnapshot } from 'firebase/firestore';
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
                date: data.date ? data.date.toDate() : new Date() 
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

  return (
    <div className="space-y-6">
        <div>
            <h2 className="text-2xl font-bold tracking-tight font-headline">Sales Dashboard</h2>
            <p className="text-muted-foreground">View sales history.</p>
        </div>
      <SalesTable data={sales} clothingItems={clothingItems} isLoading={isLoading}/>
    </div>
  );
}
