'use client';

import { createContext, useContext, useState, ReactNode, useCallback, useMemo } from 'react';
import { FilterState, StopOption, AirlineOption } from '@/types/filter.types';
import { Flight } from '@/types/flight.types';

interface FilterContextType {
  filters: FilterState;
  updatePriceRange: (range: [number, number]) => void;
  updateStops: (stops: StopOption) => void;
  updateAirlines: (airlines: string[]) => void;
  resetFilters: () => void;
  initializeFilters: (flights: Flight[]) => void;
}

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export function FilterProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<FilterState>({
    priceRange: {
      min: 0,
      max: 1000,
      current: [0, 1000],
    },
    stops: {
      selected: 'all',
      options: ['all', 'nonstop', '1+'],
    },
    airlines: {
      selected: [],
      available: [],
    },
  });

  const [initialFilters, setInitialFilters] = useState<FilterState>(filters);

  const initializeFilters = useCallback((flights: Flight[]) => {
    if (flights.length === 0) return;

    const prices = flights.map(f => f.price);
    const minPrice = Math.floor(Math.min(...prices));
    const maxPrice = Math.ceil(Math.max(...prices));

    const airlineMap = new Map<string, AirlineOption>();
    flights.forEach(flight => {
      const code = flight.airline.code;
      if (airlineMap.has(code)) {
        const existing = airlineMap.get(code)!;
        existing.count++;
      } else {
        airlineMap.set(code, {
          code,
          name: flight.airline.name,
          count: 1,
        });
      }
    });

    const uniqueAirlines = Array.from(airlineMap.values()).sort((a, b) => 
      a.name.localeCompare(b.name)
    );

    const newFilters: FilterState = {
      priceRange: {
        min: minPrice,
        max: maxPrice,
        current: [minPrice, maxPrice],
      },
      stops: {
        selected: 'all',
        options: ['all', 'nonstop', '1+'],
      },
      airlines: {
        selected: [],
        available: uniqueAirlines,
      },
    };

    setFilters(newFilters);
    setInitialFilters(newFilters);
  }, []);

  const updatePriceRange = useCallback((range: [number, number]) => {
    setFilters(prev => ({
      ...prev,
      priceRange: {
        ...prev.priceRange,
        current: range,
      },
    }));
  }, []);

  const updateStops = useCallback((stops: StopOption) => {
    setFilters(prev => ({
      ...prev,
      stops: {
        ...prev.stops,
        selected: stops,
      },
    }));
  }, []);

  const updateAirlines = useCallback((airlines: string[]) => {
    setFilters(prev => ({
      ...prev,
      airlines: {
        ...prev.airlines,
        selected: airlines,
      },
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(initialFilters);
  }, [initialFilters]);

  const value = useMemo(() => ({
    filters,
    updatePriceRange,
    updateStops,
    updateAirlines,
    resetFilters,
    initializeFilters,
  }), [filters, updatePriceRange, updateStops, updateAirlines, resetFilters, initializeFilters]);

  return (
    <FilterContext.Provider value={value}>
      {children}
    </FilterContext.Provider>
  );
}

export function useFilters() {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilters must be used within FilterProvider');
  }
  return context;
}
