'use client';

import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import { Flight } from '@/types/flight.types';
import { SearchParams } from '@/types/api.types';

interface FlightSearchResponse {
    data: Flight[];
    meta: {
        count: number;
    };
}

async function fetchFlights(params: SearchParams): Promise<Flight[]> {
    const response = await axios.get<FlightSearchResponse>('/api/flights', {
        params: {
            origin: params.origin,
            destination: params.destination,
            date: params.date,
            adults: params.adults || 1,
        },
    });

    return response.data.data;
}

export function useFlightSearch() {
    return useMutation({
        mutationFn: fetchFlights,
    });
}
