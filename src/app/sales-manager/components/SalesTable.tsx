
'use client';

import Image from 'next/image';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { Sale, ClothingItem } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

interface SalesTableProps {
  data: Sale[];
  clothingItems: ClothingItem[];
  isLoading: boolean;
}

export function SalesTable({ data, clothingItems, isLoading }: SalesTableProps) {
  const getClothingItemName = (id: string) => {
    return clothingItems.find((item) => item.id === id)?.name || 'Unknown Dress';
  };
  
  if (isLoading) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Sales History</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="flex items-center space-x-4">
                            <Skeleton className="h-16 w-16 rounded-md" />
                            <div className="space-y-2 flex-1">
                                <Skeleton className="h-4 w-3/4" />
                                <Skeleton className="h-4 w-1/2" />
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
  }

  return (
    <Card>
        <CardHeader>
            <CardTitle className="font-headline">Sales History</CardTitle>
        </CardHeader>
        <CardContent>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead className="hidden w-[100px] sm:table-cell">Image</TableHead>
                <TableHead>Dress Sold</TableHead>
                <TableHead>Sale Price</TableHead>
                <TableHead className="hidden md:table-cell">Date</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {data.length === 0 ? (
                    <TableRow>
                        <TableCell colSpan={4} className="text-center h-24">
                            No sales recorded yet.
                        </TableCell>
                    </TableRow>
                ) : data.map((sale) => (
                <TableRow key={sale.id}>
                    <TableCell className="hidden sm:table-cell">
                    <Image
                        alt="Product image"
                        className="aspect-square rounded-md object-cover"
                        height="64"
                        src={sale.photoUrl}
                        width="64"
                        data-ai-hint="dress model"
                    />
                    </TableCell>
                    <TableCell className="font-medium">
                        {getClothingItemName(sale.clothingItemId)}
                    </TableCell>
                    <TableCell>Ksh{sale.price.toFixed(2)}</TableCell>
                    <TableCell className="hidden md:table-cell">
                        {new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' }).format(sale.date)}
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
            </Table>
      </CardContent>
    </Card>
  );
}
