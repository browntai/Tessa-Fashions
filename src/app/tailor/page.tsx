
'use client';

import { useState } from 'react';
import type { TailoredOrder } from '@/lib/types';
import { initialTailoredOrders } from '@/lib/data';
import { OrdersTable } from './components/OrdersTable';
import { OrderForm } from './components/OrderForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function TailorDashboard() {
  const [orders, setOrders] = useState<TailoredOrder[]>(initialTailoredOrders);

  const handleAddOrder = (order: Omit<TailoredOrder, 'id' | 'date'>) => {
    const newOrder: TailoredOrder = {
      ...order,
      id: `to${Date.now()}`,
      date: new Date(),
    };
    setOrders((prev) => [newOrder, ...prev]);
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
        <OrdersTable data={orders} />
      </div>
    </div>
  );
}
