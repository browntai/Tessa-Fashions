
'use client';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const topDesigns = [
  { rank: 1, name: 'Elegant Evening Gown', sales: 1, price: 180 },
  { rank: 2, name: 'Summer Floral Dress', sales: 1, price: 95 },
];

export function TopSellingDesigns() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline">Top Selling Designs</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {topDesigns.map((design, index) => (
            <div key={design.rank}>
                 <div className="flex items-center gap-4">
                    <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-primary text-primary-foreground">
                        {design.rank}
                        </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <p className="font-semibold truncate">{design.name}</p>
                        <p className="text-sm text-muted-foreground">
                        {design.sales} sales • Ksh{design.price}
                        </p>
                    </div>
                </div>
                {index < topDesigns.length - 1 && <div className="border-b mt-3" />}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
