'use client';

import { Empty, Button } from 'antd';
import { useFilters } from '@/contexts/FilterContext';

export default function EmptyState() {
  const { resetFilters } = useFilters();

  return (
    <div className="flex items-center justify-center py-16">
      <Empty
        description={
          <div className="text-gray-500">
            <p className="text-lg mb-2">No flights match your filters</p>
            <p className="text-sm">Try adjusting your search criteria</p>
          </div>
        }
      >
        <Button type="primary" onClick={resetFilters}>
          Reset Filters
        </Button>
      </Empty>
    </div>
  );
}
