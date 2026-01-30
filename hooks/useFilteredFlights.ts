import { useMemo } from 'react';
import { Flight } from '@/types/flight.types';
import { FilterState } from '@/types/filter.types';

export function useFilteredFlights(rawFlights: Flight[], filters: FilterState): Flight[] {
    return useMemo(() => {
        return rawFlights.filter(flight => {
            const matchesPrice =
                flight.price >= filters.priceRange.current[0] &&
                flight.price <= filters.priceRange.current[1];

            const matchesStops = (() => {
                if (filters.stops.selected === 'all') return true;
                if (filters.stops.selected === 'nonstop') return flight.stops === 0;
                if (filters.stops.selected === '1+') return flight.stops >= 1;
                return true;
            })();

            const matchesAirline =
                filters.airlines.selected.length === 0 ||
                filters.airlines.selected.includes(flight.airline.code);

            return matchesPrice && matchesStops && matchesAirline;
        });
    }, [rawFlights, filters]);
}
