'use client';

import { Tag } from 'antd';
import { StarFilled } from '@ant-design/icons';

export default function CheapestBadge() {
  return (
    <div className="absolute top-4 right-4 z-10">
      <Tag color="green" icon={<StarFilled />} className="text-sm font-semibold px-3 py-1">
        Cheapest
      </Tag>
    </div>
  );
}
