'use client';

import { Card, Divider } from 'antd';
import { FilterOutlined } from '@ant-design/icons';
import PriceRangeFilter from './PriceRangeFilter';
import StopsFilter from './StopsFilter';
import AirlineFilter from './AirlineFilter';
import FilterActions from './FilterActions';

export default function FilterPanel() {
  return (
    <Card className="sticky top-4 shadow-lg rounded-xl border-gray-200">
      <div className="flex items-center gap-2 mb-4">
        <FilterOutlined className="text-blue-600 text-xl" />
        <h3 className="text-xl font-bold text-gray-800">Filters</h3>
      </div>
      <Divider className="my-4" />
      <PriceRangeFilter />
      <Divider className="my-4" />
      <StopsFilter />
      <Divider className="my-4" />
      <AirlineFilter />
      <FilterActions />
    </Card>
  );
}
