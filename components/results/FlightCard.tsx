'use client';

import { Card, Tag } from 'antd';
import { ClockCircleOutlined, RiseOutlined } from '@ant-design/icons';
import { Flight } from '@/types/flight.types';
import dayjs from 'dayjs';
import CheapestBadge from './CheapestBadge';

interface FlightCardProps {
  flight: Flight;
  isCheapest?: boolean;
}

export default function FlightCard({ flight, isCheapest }: FlightCardProps) {
  const formatTime = (dateString: string) => dayjs(dateString).format('HH:mm');
  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  return (
    <Card 
      className={`hover:shadow-2xl transition-all duration-300 relative border-2 ${
        isCheapest 
          ? 'ring-2 ring-green-400 bg-gradient-to-r from-green-50 to-emerald-50 border-green-200' 
          : 'border-gray-200 hover:border-blue-300'
      }`}
      hoverable
    >
      {isCheapest && <CheapestBadge />}
      
      <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
        {/* Airline Info */}
        <div className="flex items-center gap-3 md:w-1/6">
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-3 rounded-xl shadow-md">
            <RiseOutlined className="text-white text-2xl" />
          </div>
          <div>
            <div className="text-base font-bold text-gray-800">{flight.airline.name}</div>
            <div className="text-xs text-gray-500 font-medium">
              {flight.airline.code} {flight.flightNumber}
            </div>
          </div>
        </div>

        {/* Flight Route - Main Section */}
        <div className="flex-1 md:w-2/3">
          <div className="flex items-center justify-between gap-6">
            {/* Departure */}
            <div className="text-center flex-shrink-0">
              <div className="text-4xl font-bold text-gray-900">{formatTime(flight.departureTime)}</div>
              <div className="text-base font-bold text-gray-700 mt-2">{flight.origin.code}</div>
              <div className="text-sm text-gray-500">{flight.origin.city}</div>
            </div>

            {/* Duration Line */}
            <div className="flex-1 px-6 min-w-[180px]">
              <div className="relative">
                <div className="border-t-2 border-dashed border-gray-400"></div>
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="bg-white px-4 py-2 rounded-full border-2 border-gray-300 shadow-sm">
                    <ClockCircleOutlined className="text-gray-600 text-base" />
                  </div>
                </div>
              </div>
              <div className="text-sm text-gray-700 text-center mt-3 font-bold">
                {formatDuration(flight.duration)}
              </div>
              <div className="flex justify-center mt-2">
                {flight.stops > 0 ? (
                  <div className="text-xs text-orange-600 font-bold bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
                    {flight.stops} stop{flight.stops > 1 ? 's' : ''}
                  </div>
                ) : (
                  <div className="text-xs text-green-700 font-bold bg-green-100 px-4 py-1 rounded-full border border-green-300">
                    Non-stop
                  </div>
                )}
              </div>
            </div>

            {/* Arrival */}
            <div className="text-center flex-shrink-0">
              <div className="text-4xl font-bold text-gray-900">{formatTime(flight.arrivalTime)}</div>
              <div className="text-base font-bold text-gray-700 mt-2">{flight.destination.code}</div>
              <div className="text-sm text-gray-500">{flight.destination.city}</div>
            </div>
          </div>
        </div>

        {/* Cabin & Price */}
        <div className="flex md:flex-col items-center md:items-end gap-4 md:gap-3 md:w-1/6">
          <div className="text-center md:text-right">
            <Tag color="blue" className="mb-2 font-semibold text-sm px-3 py-1">
              {flight.cabinClass.charAt(0).toUpperCase() + flight.cabinClass.slice(1)}
            </Tag>
            <div className="text-xs text-gray-500 font-medium">
              {flight.availableSeats} seats left
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white px-6 py-4 rounded-2xl shadow-lg transform hover:scale-105 transition-transform">
            <div className="text-4xl font-black leading-none">
              ${flight.price.toFixed(0)}
            </div>
            <div className="text-xs opacity-90 mt-1 font-medium">{flight.currency}</div>
          </div>
        </div>
      </div>
    </Card>
  );
}
