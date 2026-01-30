'use client';

import { Form, Button, DatePicker, AutoComplete } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { POPULAR_AIRPORTS } from '@/config/constants';
import dayjs from 'dayjs';

interface SearchFormProps {
  onSearch: (values: { origin: string; destination: string; date: string }) => void;
  loading?: boolean;
}

export default function SearchForm({ onSearch, loading }: SearchFormProps) {
  const [form] = Form.useForm();

  const airportOptions = POPULAR_AIRPORTS.map(airport => ({
    value: airport.code,
    label: `${airport.code} - ${airport.name} (${airport.city})`,
  }));

  const handleSubmit = (values: any) => {
    onSearch({
      origin: values.origin,
      destination: values.destination,
      date: dayjs(values.date).format('YYYY-MM-DD'),
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-3 rounded-xl">
          <SearchOutlined className="text-white text-2xl" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Search Flights</h1>
          <p className="text-gray-500 text-sm">Find the best deals for your next trip</p>
        </div>
      </div>
      
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        <Form.Item
          name="origin"
          label={<span className="font-semibold text-gray-700">From</span>}
          rules={[{ required: true, message: 'Please select origin' }]}
        >
          <AutoComplete
            options={airportOptions}
            placeholder="Select origin airport"
            filterOption={(input, option) =>
              option?.label.toLowerCase().includes(input.toLowerCase()) ?? false
            }
            size="large"
            className="font-medium"
          />
        </Form.Item>

        <Form.Item
          name="destination"
          label={<span className="font-semibold text-gray-700">To</span>}
          rules={[{ required: true, message: 'Please select destination' }]}
        >
          <AutoComplete
            options={airportOptions}
            placeholder="Select destination airport"
            filterOption={(input, option) =>
              option?.label.toLowerCase().includes(input.toLowerCase()) ?? false
            }
            size="large"
            className="font-medium"
          />
        </Form.Item>

        <Form.Item
          name="date"
          label={<span className="font-semibold text-gray-700">Departure Date</span>}
          rules={[{ required: true, message: 'Please select date' }]}
        >
          <DatePicker
            className="w-full font-medium"
            size="large"
            disabledDate={(current) => current && current < dayjs().startOf('day')}
          />
        </Form.Item>

        <Form.Item label=" " className="md:pt-0">
          <Button
            type="primary"
            htmlType="submit"
            icon={<SearchOutlined />}
            size="large"
            loading={loading}
            className="w-full h-12 font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
          >
            Search Flights
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}
