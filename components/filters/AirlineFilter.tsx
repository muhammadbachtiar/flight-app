'use client';

import { Checkbox, Typography } from 'antd';
import { useFilters } from '@/contexts/FilterContext';

const { Text } = Typography;

export default function AirlineFilter() {
  const { filters, updateAirlines } = useFilters();

  const options = filters.airlines.available.map(airline => ({
    label: `${airline.name} (${airline.count})`,
    value: airline.code,
  }));

  return (
    <div className="mb-6">
      <Text strong className="block mb-3 text-gray-700">
        Airlines
      </Text>
      <Checkbox.Group
        options={options}
        value={filters.airlines.selected}
        onChange={(values) => updateAirlines(values as string[])}
        className="flex flex-col gap-2"
      />
    </div>
  );
}
