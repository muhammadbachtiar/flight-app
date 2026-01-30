'use client';

import { Drawer, Button } from 'antd';
import { FilterOutlined } from '@ant-design/icons';
import { useState } from 'react';
import FilterPanel from '../filters/FilterPanel';

export default function MobileFilterDrawer() {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <div className="md:hidden mb-4">
        <Button
          type="primary"
          icon={<FilterOutlined />}
          onClick={() => setVisible(true)}
          block
          size="large"
        >
          Filters
        </Button>
      </div>

      <Drawer
        title="Filters"
        placement="bottom"
        onClose={() => setVisible(false)}
        open={visible}
        size="large"
      >
        <FilterPanel />
        <div className="mt-4">
          <Button type="primary" block onClick={() => setVisible(false)}>
            Apply Filters
          </Button>
        </div>
      </Drawer>
    </>
  );
}
