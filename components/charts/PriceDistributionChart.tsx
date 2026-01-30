'use client';

import { useMemo } from 'react';
import { Card } from 'antd';
import { BarChartOutlined } from '@ant-design/icons';
import { Flight } from '@/types/flight.types';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface PriceDistributionChartProps {
  flights: Flight[];
}

interface ChartDataPoint {
  range: string;
  count: number;
  minPrice: number;
  maxPrice: number;
}

export default function PriceDistributionChart({ flights }: PriceDistributionChartProps) {
  const chartData = useMemo(() => {
    if (flights.length === 0) return [];

    const bucketSize = 50;
    const prices = flights.map(f => f.price);
    const minPrice = Math.floor(Math.min(...prices) / bucketSize) * bucketSize;
    const maxPrice = Math.ceil(Math.max(...prices) / bucketSize) * bucketSize;

    const buckets: ChartDataPoint[] = [];
    for (let i = minPrice; i <= maxPrice; i += bucketSize) {
      buckets.push({
        range: `$${i}-${i + bucketSize}`,
        count: 0,
        minPrice: i,
        maxPrice: i + bucketSize,
      });
    }

    flights.forEach(flight => {
      const bucket = buckets.find(
        b => flight.price >= b.minPrice && flight.price < b.maxPrice
      );
      if (bucket) bucket.count++;
    });

    return buckets.filter(b => b.count > 0);
  }, [flights]);

  if (flights.length === 0) {
    return null;
  }

  return (
    <Card className="shadow-xl rounded-2xl border-2 border-gray-200">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-3 rounded-xl shadow-md">
          <BarChartOutlined className="text-white text-2xl" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-800">Price Distribution</h3>
          <p className="text-sm text-gray-500">Number of flights per price range</p>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis 
            dataKey="range" 
            tick={{ fontSize: 12, fill: '#6B7280' }}
            angle={-45}
            textAnchor="end"
            height={80}
          />
          <YAxis 
            tick={{ fontSize: 12, fill: '#6B7280' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(255, 255, 255, 0.98)',
              border: '2px solid #E5E7EB',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
              padding: '12px'
            }}
            formatter={(value) => [`${value || 0} flights`, 'Count']}
          />
          <Bar 
            dataKey="count" 
            fill="url(#colorGradient)" 
            radius={[8, 8, 0, 0]}
          />
          <defs>
            <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4F46E5" stopOpacity={1} />
              <stop offset="100%" stopColor="#818CF8" stopOpacity={1} />
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
