
'use client';

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import type { Sale } from '@/lib/types';
import { useMemo } from 'react';

const chartConfig = {
  sales: {
    label: 'Sales',
    color: 'hsl(var(--primary))',
  },
};

interface MonthlyTrendsChartProps {
    sales: Sale[];
}

export function MonthlyTrendsChart({ sales }: MonthlyTrendsChartProps) {
  const chartData = useMemo(() => {
    const monthlySales: { [key: string]: number } = {
      'Jan': 0, 'Feb': 0, 'Mar': 0, 'Apr': 0, 'May': 0, 'Jun': 0,
      'Jul': 0, 'Aug': 0, 'Sep': 0, 'Oct': 0, 'Nov': 0, 'Dec': 0,
    };
    
    sales.forEach(sale => {
        const month = new Date(sale.date).toLocaleString('default', { month: 'short' });
        if(monthlySales[month] !== undefined) {
            monthlySales[month] += sale.price;
        }
    });

    const currentMonthIndex = new Date().getMonth();
    const monthOrder = Object.keys(monthlySales);

    // Get last 6 months including current
    const last6Months = Array.from({ length: 6 }, (_, i) => {
      const monthIndex = (currentMonthIndex - i + 12) % 12;
      return monthOrder[monthIndex];
    }).reverse();


    return last6Months.map(month => ({
      month,
      sales: monthlySales[month] || 0
    }));

  }, [sales]);
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Monthly Trends</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis
                    dataKey="month"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                />
                <YAxis
                    tickFormatter={(value) => `Ksh${value/1000}k`}
                    tickLine={false}
                    axisLine={false}
                    width={50}
                 />
                <Tooltip
                    cursor={{ fill: 'hsl(var(--muted))' }}
                    content={<ChartTooltipContent
                        formatter={(value) => `Ksh${Number(value).toLocaleString()}`}
                        indicator="dot"
                    />}
                />
                <Bar dataKey="sales" fill="var(--color-sales)" radius={4} />
            </BarChart>
            </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
