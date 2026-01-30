'use client';

import { Flight } from '@/types/flight.types';
import FlightCard from './FlightCard';
import EmptyState from './EmptyState';

interface FlightListProps {
  flights: Flight[];
}

export default function FlightList({ flights }: FlightListProps) {
  if (flights.length === 0) {
    return <EmptyState />;
  }

  const cheapestFlight = flights.reduce((min, flight) => 
    flight.price < min.price ? flight : min
  , flights[0]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          {flights.length} {flights.length === 1 ? 'Flight' : 'Flights'} Found
        </h2>
      </div>
      
      <div className="space-y-6">
        {flights.map((flight) => (
          <FlightCard
            key={flight.id}
            flight={flight}
            isCheapest={flight.id === cheapestFlight.id}
          />
        ))}
      </div>
    </div>
  );
}
