
'use client';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const topDesigns: any[] = [
];

export function TopSellingDesigns() {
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
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-muted-foreground">No sales data yet.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
