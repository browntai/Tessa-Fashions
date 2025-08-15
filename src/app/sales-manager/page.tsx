
'use client';

import { useState } from 'react';
import type { Sale, ClothingItem } from '@/lib/types';
import { initialSales, initialClothingItems } from '@/lib/data';
import { SalesTable } from './components/SalesTable';
import { SaleForm } from './components/SaleForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function SalesManagerDashboard() {
  const [sales, setSales] = useState<Sale[]>(initialSales);
  const [clothingItems] = useState<ClothingItem[]>(initialClothingItems);

  const handleAddSale = (sale: Omit<Sale, 'id' | 'date'>) => {
    const newSale: Sale = {
      ...sale,
      id: `s${Date.now()}`,
      date: new Date(),
    };
    setSales((prev) => [newSale, ...prev]);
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
        <SalesTable data={sales} clothingItems={clothingItems} />
      </div>
    </div>
  );
}
