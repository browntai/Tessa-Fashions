
'use client';

import { MonthlyTrendsChart } from './components/MonthlyTrendsChart';
import { TopSellingDesigns } from './components/TopSellingDesigns';

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
       <div>
            <h2 className="text-2xl font-bold tracking-tight font-headline">Dashboard</h2>
            <p className="text-muted-foreground">An overview of your store's performance.</p>
        </div>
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
