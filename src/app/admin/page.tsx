
'use client';

import { MonthlyTrendsChart } from './components/MonthlyTrendsChart';
import { TopSellingDesigns } from './components/TopSellingDesigns';
import { StatsGrid } from './components/StatsGrid';
import { initialClothingItems, initialSales, initialTailoredOrders } from '@/lib/data';

export default function AdminDashboard() {
  const totalRevenue = initialSales.reduce((sum, sale) => sum + sale.price, 0) + initialTailoredOrders.reduce((sum, order) => sum + order.price, 0);
  const totalDresses = initialClothingItems.length;
  const salesMade = initialSales.length;
  const customOrders = initialTailoredOrders.length;
  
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
          <TopSellingDesigns />
        </div>
        <div className="lg:col-span-4">
          <MonthlyTrendsChart />
        </div>
      </div>
    </div>
  );
}
