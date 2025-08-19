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
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { updateSaleStatus } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle, MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

interface SalesTableProps {
  data: Sale[];
  clothingItems: ClothingItem[];
  isLoading: boolean;
  onEdit: (item: Sale) => void;
  onDelete: (id: string) => void;
}

export function SalesTable({ data, clothingItems, isLoading, onEdit, onDelete }: SalesTableProps) {
  const { toast } = useToast();
  
  const getClothingItemInfo = (id: string) => {
    return clothingItems.find((item) => item.id === id);
  };
  
  const handleCompleteSale = async (saleId: string) => {
    try {
        await updateSaleStatus(saleId, 'completed');
        toast({
            variant: 'success',
            title: 'Sale Completed!',
            description: 'The payment has been marked as completed.'
        });
    } catch (error) {
        toast({
            variant: 'destructive',
            title: 'Update Failed',
            description: 'Could not update the sale status. Please try again.'
        });
    }
  };

  if (isLoading) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Sales History</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className="flex items-center space-x-4">
                            <Skeleton className="h-12 w-12 rounded-md" />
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
            <CardTitle className="font-headline">Recent Sales</CardTitle>
        </CardHeader>
        <CardContent>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead className="hidden w-[80px] sm:table-cell">Image</TableHead>
                <TableHead>Dress Sold</TableHead>
                <TableHead>Color</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden md:table-cell">Date</TableHead>
                <TableHead><span className="sr-only">Actions</span></TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {data.length === 0 ? (
                    <TableRow>
                        <TableCell colSpan={8} className="text-center h-24">
                            No sales recorded yet.
                        </TableCell>
                    </TableRow>
                ) : data.map((sale) => {
                    const item = getClothingItemInfo(sale.clothingItemId);
                    const colorName = item?.colors.find(c => c.id === sale.colorId)?.color || 'N/A';
                    return (
                        <TableRow key={sale.id}>
                            <TableCell className="hidden sm:table-cell">
                            <Image
                                alt="Product image"
                                className="aspect-square rounded-md object-cover"
                                height="64"
                                src={item?.photoUrl || `https://placehold.co/64x64.png`}
                                width="64"
                                data-ai-hint="dress model"
                            />
                            </TableCell>
                            <TableCell className="font-medium">
                                {item?.name || 'Unknown Dress'}
                            </TableCell>
                            <TableCell>
                                <Badge variant="outline">{colorName}</Badge>
                            </TableCell>
                             <TableCell>{sale.quantity}</TableCell>
                            <TableCell>
                                {sale.status === 'deposit' ? (
                                    <span>Ksh{sale.depositAmount?.toFixed(2)} <span className="text-muted-foreground text-xs">/ Ksh{sale.price.toFixed(2)}</span></span>
                                ) : (
                                    <span>Ksh{sale.price.toFixed(2)}</span>
                                )}
                            </TableCell>
                            <TableCell>
                                <Badge variant={sale.status === 'completed' ? 'default' : 'secondary'}>
                                    {sale.status === 'completed' ? 'Completed' : 'Deposit'}
                                </Badge>
                            </TableCell>
                            <TableCell className="hidden md:table-cell">
                                {new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' }).format(sale.date)}
                            </TableCell>
                             <TableCell>
                                <div className="flex items-center gap-2">
                                    {sale.status === 'deposit' && (
                                        <TooltipProvider>
                                            <Tooltip>
                                                <TooltipTrigger asChild>
                                                    <Button variant="ghost" size="icon" onClick={() => handleCompleteSale(sale.id)}>
                                                        <CheckCircle className="h-4 w-4 text-green-500"/>
                                                        <span className="sr-only">Complete Sale</span>
                                                    </Button>
                                                </TooltipTrigger>
                                                <TooltipContent>
                                                    <p>Complete Sale</p>
                                                </TooltipContent>
                                            </Tooltip>
                                        </TooltipProvider>
                                    )}
                                </div>
                            </TableCell>
                        </TableRow>
                    )
                })}
            </TableBody>
            </Table>
      </CardContent>
    </Card>
  );
}
