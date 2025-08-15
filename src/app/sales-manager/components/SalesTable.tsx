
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

interface SalesTableProps {
  data: Sale[];
  clothingItems: ClothingItem[];
}

export function SalesTable({ data, clothingItems }: SalesTableProps) {
  const getClothingItemName = (id: string) => {
    return clothingItems.find((item) => item.id === id)?.name || 'Unknown Dress';
  };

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
                {data.map((sale) => (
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
