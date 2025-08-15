
'use client';

import { useState, useEffect } from 'react';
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
import type { ClothingItem } from '@/lib/types';
import { collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function ClothingPage() {
  const [clothingItems, setClothingItems] = useState<ClothingItem[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ClothingItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "clothing"), (snapshot) => {
        const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ClothingItem));
        setClothingItems(items);
        setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleAddItem = () => {
    setSelectedItem(null);
    setIsFormOpen(true);
  };
  
  const handleEditItem = (item: ClothingItem) => {
    setSelectedItem(item);
    setIsFormOpen(true);
  }

  const handleDeleteItem = async (id: string) => {
    if (!id) return;
    await deleteDoc(doc(db, "clothing", id));
  };
  
  const handleFormSubmit = async (data: Omit<ClothingItem, 'id'> | ClothingItem) => {
    if ('id' in data && data.id) {
        const docRef = doc(db, "clothing", data.id);
        const { id, ...updateData } = data;
        await updateDoc(docRef, updateData);
    } else {
        await addDoc(collection(db, "clothing"), data);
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
        isLoading={isLoading}
        />
    </div>
  );
}
