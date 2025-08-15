
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { ClothingTable } from '../components/ClothingTable';
import { ClothingForm } from '../components/ClothingForm';
import { initialClothingItems } from '@/lib/data';
import type { ClothingItem } from '@/lib/types';

export default function ClothingPage() {
  const [clothingItems, setClothingItems] = useState<ClothingItem[]>(initialClothingItems);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ClothingItem | null>(null);

  const handleAddItem = () => {
    setSelectedItem(null);
    setIsFormOpen(true);
  };
  
  const handleEditItem = (item: ClothingItem) => {
    setSelectedItem(item);
    setIsFormOpen(true);
  }

  const handleDeleteItem = (id: string) => {
    setClothingItems(prev => prev.filter(item => item.id !== id));
  };
  
  const handleFormSubmit = (data: ClothingItem) => {
    if (selectedItem) {
        setClothingItems(prev => prev.map(item => item.id === data.id ? data : item));
    } else {
        setClothingItems(prev => [data, ...prev]);
    }
    setIsFormOpen(false);
    setSelectedItem(null);
  }
  
  const handleFormClose = () => {
    setIsFormOpen(false);
    setSelectedItem(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
            <h2 className="text-2xl font-bold tracking-tight font-headline">Clothing Inventory</h2>
            <p className="text-muted-foreground">Manage your boutique's collection of dresses.</p>
        </div>
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogTrigger asChild>
                <Button onClick={handleAddItem}>
                    <PlusCircle className="mr-2" />
                    Add New Dress
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-4xl">
                <DialogHeader>
                    <DialogTitle className="font-headline">{selectedItem ? "Edit Dress" : "Add New Dress"}</DialogTitle>
                </DialogHeader>
                <ClothingForm onSubmit={handleFormSubmit} initialData={selectedItem} onClose={handleFormClose} />
            </DialogContent>
        </Dialog>
      </div>

      <ClothingTable 
        data={clothingItems} 
        onEdit={handleEditItem}
        onDelete={handleDeleteItem}
        />
    </div>
  );
}
