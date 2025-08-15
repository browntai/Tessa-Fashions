
'use client';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { ClothingItem, Sale } from '@/lib/types';
import { useMemo } from 'react';
import Image from 'next/image';

interface TopSellingDesignsProps {
    sales: Sale[];
    clothingItems: ClothingItem[];
}

export function TopSellingDesigns({ sales, clothingItems }: TopSellingDesignsProps) {
  const topDesigns = useMemo(() => {
    if (!sales.length || !clothingItems.length) return [];

    const salesByItem: { [key: string]: { sales: number, totalRevenue: number } } = {};
    
    sales.forEach(sale => {
        if (!salesByItem[sale.clothingItemId]) {
            salesByItem[sale.clothingItemId] = { sales: 0, totalRevenue: 0 };
        }
        salesByItem[sale.clothingItemId].sales += 1;
        salesByItem[sale.clothingItemId].totalRevenue += sale.price;
    });

    return Object.entries(salesByItem)
        .map(([clothingItemId, data]) => {
            const item = clothingItems.find(i => i.id === clothingItemId);
            return {
                ...item,
                ...data,
            }
        })
        .sort((a,b) => b.sales - a.sales)
        .slice(0, 5)
        .map((item, index) => ({
            rank: index + 1,
            name: item.name,
            photoUrl: item.photoUrl,
            sales: item.sales,
            price: item.totalRevenue / item.sales,
        }));

  }, [sales, clothingItems]);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline">Top Selling Designs</CardTitle>
      </CardHeader>
      <CardContent>
        {topDesigns.length > 0 ? (
          <div className="space-y-6">
            {topDesigns.map((design, index) => (
              <div key={design.rank}>
                  <div className="flex items-center gap-4">
                      <Avatar className="h-10 w-10">
                          {design.photoUrl ? (
                            <Image src={design.photoUrl} alt={design.name!} width={40} height={40} className="object-cover rounded-full" />
                          ) : (
                            <AvatarFallback className="bg-primary text-primary-foreground">
                            {design.rank}
                            </AvatarFallback>
                          )}
                      </Avatar>
                      <div className="flex-1">
                          <p className="font-semibold truncate">{design.name}</p>
                          <p className="text-sm text-muted-foreground">
                          {design.sales} sales • Ksh{design.price.toLocaleString()}
                          </p>
                      </div>
                  </div>
                  {index < topDesigns.length - 1 && <div className="border-b mt-3" />}
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-muted-foreground">No sales data yet.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
