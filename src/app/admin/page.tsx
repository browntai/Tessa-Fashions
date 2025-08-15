
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import type { ClothingItem } from '@/lib/types';
import { initialClothingItems } from '@/lib/data';
import { ClothingTable } from './components/ClothingTable';
import { ClothingForm } from './components/ClothingForm';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

export default function AdminDashboard() {
  const [clothingItems, setClothingItems] = useState<ClothingItem[]>(initialClothingItems);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ClothingItem | null>(null);

  const handleAddItem = (item: ClothingItem) => {
    setClothingItems((prev) => [...prev, { ...item, id: `d${Date.now()}` }]);
    setIsFormOpen(false);
  };

  const handleUpdateItem = (item: ClothingItem) => {
    setClothingItems((prev) => prev.map((i) => (i.id === item.id ? item : i)));
    setEditingItem(null);
    setIsFormOpen(false);
  };

  const handleDeleteItem = (id: string) => {
    setClothingItems((prev) => prev.filter((i) => i.id !== id));
  };

  const openEditForm = (item: ClothingItem) => {
    setEditingItem(item);
    setIsFormOpen(true);
  };
  
  const openNewForm = () => {
    setEditingItem(null);
    setIsFormOpen(true);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
            <h2 className="text-2xl font-bold tracking-tight font-headline">Clothing Inventory</h2>
            <p className="text-muted-foreground">Manage your collection of dresses.</p>
        </div>
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogTrigger asChild>
                <Button onClick={openNewForm}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add New Dress
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-4xl">
                <DialogHeader>
                    <DialogTitle className="font-headline">{editingItem ? 'Edit Dress' : 'Add a New Dress'}</DialogTitle>
                    <DialogDescription>
                        {editingItem ? 'Update the details of the existing dress.' : 'Fill in the details to add a new dress to the inventory.'}
                    </DialogDescription>
                </DialogHeader>
                <ClothingForm
                    onSubmit={editingItem ? handleUpdateItem : handleAddItem}
                    initialData={editingItem}
                    onClose={() => setIsFormOpen(false)}
                />
            </DialogContent>
        </Dialog>
      </div>

      <ClothingTable
        data={clothingItems}
        onEdit={openEditForm}
        onDelete={handleDeleteItem}
      />
    </div>
  );
}
