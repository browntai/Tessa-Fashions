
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
import type { TailoredOrder } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

interface OrdersTableProps {
  data: TailoredOrder[];
  isLoading: boolean;
}

export function OrdersTable({ data, isLoading }: OrdersTableProps) {
  if (isLoading) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Tailored Order History</CardTitle>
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
            <CardTitle className="font-headline">Tailored Order History</CardTitle>
        </CardHeader>
        <CardContent>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead className="hidden w-[100px] sm:table-cell">Design</TableHead>
                <TableHead>Material Details</TableHead>
                <TableHead>Price</TableHead>
                <TableHead className="hidden md:table-cell">Date</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {data.length === 0 ? (
                    <TableRow>
                        <TableCell colSpan={4} className="text-center h-24">
                            No tailored orders recorded yet.
                        </TableCell>
                    </TableRow>
                ) : data.map((order) => (
                <TableRow key={order.id}>
                    <TableCell className="hidden sm:table-cell">
                    <Image
                        alt="Design photo"
                        className="aspect-square rounded-md object-cover"
                        height="64"
                        src={order.designPhotoUrl}
                        width="64"
                        data-ai-hint="fashion sketch"
                    />
                    </TableCell>
                    <TableCell className="font-medium line-clamp-2">
                        {order.materialDetails}
                    </TableCell>
                    <TableCell>Ksh{order.price.toFixed(2)}</TableCell>
                    <TableCell className="hidden md:table-cell">
                        {new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(order.date))}
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
            </Table>
        </CardContent>
    </Card>
  );
}
