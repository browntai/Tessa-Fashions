
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, Package, TrendingUp, ShoppingCart } from 'lucide-react';

interface StatsGridProps {
    totalRevenue: number;
    totalDresses: number;
    salesMade: number;
    customOrders: number;
}

export function StatsGrid({ totalRevenue, totalDresses, salesMade, customOrders }: StatsGridProps) {
  const stats = [
    {
      title: 'Total Revenue',
      value: `Ksh${totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: 'from-blue-500 to-purple-600',
    },
    {
      title: 'Total Dresses',
      value: totalDresses,
      icon: Package,
      color: 'from-pink-500 to-red-500',
    },
    {
      title: 'Sales Made',
      value: salesMade,
      icon: TrendingUp,
      color: 'from-cyan-400 to-blue-500',
    },
    {
      title: 'Custom Orders',
      value: customOrders,
      icon: ShoppingCart,
      color: 'from-green-400 to-teal-500',
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className={`bg-gradient-to-br ${stat.color} text-white`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-white/80" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
