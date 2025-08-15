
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

interface OrdersTableProps {
  data: TailoredOrder[];
}

export function OrdersTable({ data }: OrdersTableProps) {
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
                {data.map((order) => (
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
                        {new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' }).format(order.date)}
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
            </Table>
        </CardContent>
    </Card>
  );
}
