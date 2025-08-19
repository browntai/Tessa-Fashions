'use client';

import { useState, useEffect } from 'react';
import type { Sale, ClothingItem } from '@/lib/types';
import { SalesTable } from './components/SalesTable';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import Link from 'next/link';

export default function SalesPage() {
  const [sales, setSales] = useState<Sale[]>([]);
  const [clothingItems, setClothingItems] = useState<ClothingItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "sales"), orderBy('date', 'desc'));
    const unsubSales = onSnapshot(q, (snapshot) => {
        const salesData = snapshot.docs.map(doc => {
            const data = doc.data();
            return {
                id: doc.id,
                ...data,
                date: data.date ? data.date.toDate() : new Date() 
            } as Sale;
        });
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
        <div className="flex items-center justify-between">
            <div>
                <h2 className="text-2xl font-bold tracking-tight font-headline">Sales Management</h2>
                <p className="text-muted-foreground">Record new sales and view sales history.</p>
            </div>
            <Button asChild>
                <Link href="/admin/record-sale">
                    <PlusCircle className="mr-2" />
                    Record New Sale
                </Link>
            </Button>
        </div>
      <SalesTable data={sales} clothingItems={clothingItems} isLoading={isLoading}/>
    </div>
  );
}

    