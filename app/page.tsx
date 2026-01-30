'use client';

import { useState, useEffect, useRef } from 'react';
import SearchForm from '@/components/search/SearchForm';
import FilterPanel from '@/components/filters/FilterPanel';
import FlightList from '@/components/results/FlightList';
import PriceDistributionChart from '@/components/charts/PriceDistributionChart';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import ErrorBoundary from '@/components/ui/ErrorBoundary';
import MobileFilterDrawer from '@/components/ui/MobileFilterDrawer';
import { FilterProvider, useFilters } from '@/contexts/FilterContext';
import { useFlightSearch } from '@/hooks/useFlightSearch';
import { useFilteredFlights } from '@/hooks/useFilteredFlights';
import { Flight } from '@/types/flight.types';
import { Alert } from 'antd';

function FlightSearchContent() {
  const { mutate, data, isPending, isError, error } = useFlightSearch();
  const { initializeFilters, filters } = useFilters();
  const [flights, setFlights] = useState<Flight[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const hasLoadedInitial = useRef(false);

  useEffect(() => {
    if (data) {
      setFlights(data);
      initializeFilters(data);
    }
  }, [data, initializeFilters]);

  useEffect(() => {
    if (!hasLoadedInitial.current) {
      hasLoadedInitial.current = true;
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const dateStr = tomorrow.toISOString().split('T')[0];
      
      mutate({
        origin: 'JFK',
        destination: 'LAX',
        date: dateStr,
        adults: 1,
      });
      setHasSearched(true);
    }
  }, [mutate]);

  const filteredFlights = useFilteredFlights(flights, filters);

  const handleSearch = (params: { origin: string; destination: string; date: string }) => {
    mutate(params);
    setHasSearched(true);
  };

  return (
    <div className="w-full min-h-screen">
      <div className="container mx-auto px-6 py-8">
        <SearchForm onSearch={handleSearch} loading={isPending} />

        {!hasSearched && !isPending && (
          <Alert
            message="Welcome to Flight Search Engine"
            description="Loading sample flights... Try changing the search criteria above!"
            type="info"
            showIcon
            className="mb-6"
          />
        )}

        {isError && (
          <ErrorBoundary
            error={(error as any)?.response?.data?.error || 'Failed to search flights'}
            onRetry={() => {}}
          />
        )}

        {isPending && <LoadingSkeleton />}

        {!isPending && !isError && flights.length > 0 && (
          <>
            {flights.length === 8 && (
              <Alert
                message="Using Mock Data"
                description="These are sample flights for demonstration. Add Amadeus API credentials in .env.local for real data."
                type="warning"
                closable
                className="mb-6"
              />
            )}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-3">
                <div className="hidden lg:block">
                  <FilterPanel />
                </div>
                <div className="lg:hidden">
                  <MobileFilterDrawer />
                </div>
              </div>

              <div className="lg:col-span-9">
                <div className="mb-8">
                  <PriceDistributionChart flights={filteredFlights} />
                </div>
                <FlightList flights={filteredFlights} />
              </div>
            </div>
          </>
        )}

        {!isPending && !isError && hasSearched && flights.length === 0 && (
          <Alert
            message="No Flights Found"
            description="No flights available for this route. Try different airports or dates."
            type="info"
            showIcon
            className="mb-6"
          />
        )}
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <FilterProvider>
      <FlightSearchContent />
    </FilterProvider>
  );
}
