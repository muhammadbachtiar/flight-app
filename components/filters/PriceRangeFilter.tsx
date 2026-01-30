'use client';

import { Slider, Typography } from 'antd';
import { useFilters } from '@/contexts/FilterContext';

const { Text } = Typography;

export default function PriceRangeFilter() {
  const { filters, updatePriceRange } = useFilters();

  const handleChange = (value: number | number[]) => {
    updatePriceRange(value as [number, number]);
  };

  return (
    <div className="mb-6">
      <Text strong className="block mb-3 text-gray-700">
        Price Range
      </Text>
      <Slider
        range
        min={filters.priceRange.min}
        max={filters.priceRange.max}
        value={filters.priceRange.current}
        onChange={handleChange}
        tooltip={{
          formatter: (value) => `$${value}`,
        }}
        className="mb-2"
      />
      <div className="flex justify-between text-sm text-gray-600">
        <span>${filters.priceRange.current[0]}</span>
        <span>${filters.priceRange.current[1]}</span>
      </div>
    </div>
  );
}
