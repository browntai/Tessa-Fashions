
'use client';

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

const chartData = [
  { month: 'Jan', sales: 1200 },
  { month: 'Feb', sales: 1800 },
  { month: 'Mar', sales: 2200 },
  { month: 'Apr', sales: 1900 },
  { month: 'May', sales: 2500 },
  { month: 'Jun', sales: 2800 },
];

const chartConfig = {
  sales: {
    label: 'Sales',
    color: 'hsl(var(--primary))',
  },
};

export function MonthlyTrendsChart() {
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
                        formatter={(value) => `Ksh${value}`}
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
