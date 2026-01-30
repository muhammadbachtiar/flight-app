'use client';

import { Button } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';
import { useFilters } from '@/contexts/FilterContext';

export default function FilterActions() {
  const { resetFilters, filters } = useFilters();

  const activeFilterCount = [
    filters.stops.selected !== 'all' ? 1 : 0,
    filters.airlines.selected.length > 0 ? 1 : 0,
    filters.priceRange.current[0] !== filters.priceRange.min ||
    filters.priceRange.current[1] !== filters.priceRange.max ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  return (
    <div className="mt-6">
      <Button
        type="default"
        icon={<ReloadOutlined />}
        onClick={resetFilters}
        block
        disabled={activeFilterCount === 0}
      >
        Reset Filters
        {activeFilterCount > 0 && ` (${activeFilterCount} active)`}
      </Button>
    </div>
  );
}
