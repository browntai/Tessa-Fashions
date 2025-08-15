
'use client';

import { useState, useEffect } from 'react';
import type { TailoredOrder } from '@/lib/types';
import { OrdersTable } from './components/OrdersTable';
import { OrderForm } from './components/OrderForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { collection, addDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function TailorDashboard() {
  const [orders, setOrders] = useState<TailoredOrder[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "tailoredOrders"), (snapshot) => {
        const ordersData = snapshot.docs.map(doc => {
            const data = doc.data();
            return {
                id: doc.id,
                ...data,
                date: data.date.toDate()
            } as TailoredOrder;
        }).sort((a,b) => b.date.getTime() - a.date.getTime());
        setOrders(ordersData);
        setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleAddOrder = async (order: Omit<TailoredOrder, 'id' | 'date'>) => {
    await addDoc(collection(db, 'tailoredOrders'), {
        ...order,
        date: serverTimestamp(),
    });
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="md:col-span-2">
            <h2 className="text-2xl font-bold tracking-tight font-headline">Tailor's Dashboard</h2>
            <p className="text-muted-foreground">Record new tailored orders and view your work history.</p>
        </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Record New Tailored Order</CardTitle>
          <CardDescription>Enter the details for a new bespoke dress order.</CardDescription>
        </CardHeader>
        <CardContent>
          <OrderForm onSubmit={handleAddOrder} />
        </CardContent>
      </Card>
      <div className="md:col-span-2">
        <OrdersTable data={orders} isLoading={isLoading} />
      </div>
    </div>
  );
}
