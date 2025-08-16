
'use client';

import { useEffect, useState } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { MonthlyTrendsChart } from './components/MonthlyTrendsChart';
import { TopSellingDesigns } from './components/TopSellingDesigns';
import { StatsGrid } from './components/StatsGrid';
import type { Sale, TailoredOrder, ClothingItem } from '@/lib/types';

export default function AdminDashboard() {
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [totalDresses, setTotalDresses] = useState(0);
  const [salesMade, setSalesMade] = useState(0);
  const [customOrders, setCustomOrders] = useState(0);
  const [sales, setSales] = useState<Sale[]>([]);
  const [clothingItems, setClothingItems] = useState<ClothingItem[]>([]);

  useEffect(() => {
    const unsubSales = onSnapshot(collection(db, "sales"), (snapshot) => {
        const salesData = snapshot.docs.map(doc => ({ ...doc.data(), date: doc.data().date ? doc.data().date.toDate() : new Date() })) as Sale[];
        setSales(salesData);
        setSalesMade(snapshot.size);
    });

    const unsubOrders = onSnapshot(collection(db, "tailoredOrders"), (snapshot) => {
        const ordersData = snapshot.docs.map(doc => doc.data() as TailoredOrder);
        setCustomOrders(snapshot.size);
        
        const salesRevenue = sales.reduce((sum, sale) => sum + sale.price, 0);
        const ordersRevenue = ordersData.reduce((sum, order) => sum + order.price, 0);
        setTotalRevenue(salesRevenue + ordersRevenue);
    });

    const unsubClothing = onSnapshot(collection(db, "clothing"), (snapshot) => {
        setTotalDresses(snapshot.size);
        const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ClothingItem));
        setClothingItems(items);
    });

    return () => {
        unsubSales();
        unsubOrders();
        unsubClothing();
    };
  }, [sales]);

  
  return (
    <div className="space-y-6">
       <div>
            <h2 className="text-2xl font-bold tracking-tight font-headline">Admin Dashboard</h2>
            <p className="text-muted-foreground">Boutique Analytics Overview</p>
        </div>

      <StatsGrid
        totalRevenue={totalRevenue}
        totalDresses={totalDresses}
        salesMade={salesMade}
        customOrders={customOrders}
      />
        
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-3">
          <TopSellingDesigns sales={sales} clothingItems={clothingItems} />
        </div>
        <div className="lg:col-span-4">
          <MonthlyTrendsChart sales={sales} />
        </div>
      </div>
    </div>
  );
}
