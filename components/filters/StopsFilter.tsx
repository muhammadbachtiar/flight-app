'use client';

import { Radio, Typography } from 'antd';
import { useFilters } from '@/contexts/FilterContext';
import { StopOption } from '@/types/filter.types';

const { Text } = Typography;

export default function StopsFilter() {
  const { filters, updateStops } = useFilters();

  const options = [
    { label: 'All Stops', value: 'all' as StopOption },
    { label: 'Non-stop', value: 'nonstop' as StopOption },
    { label: '1+ Stops', value: '1+' as StopOption },
  ];

  return (
    <div className="mb-6">
      <Text strong className="block mb-3 text-gray-700">
        Number of Stops
      </Text>
      <Radio.Group
        options={options}
        value={filters.stops.selected}
        onChange={(e) => updateStops(e.target.value)}
        className="flex flex-col gap-2"
      />
    </div>
  );
}
