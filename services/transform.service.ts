import { Flight, Airport, Airline } from '@/types/flight.types';
import { AmadeusResponse, AmadeusFlightOffer } from '@/types/api.types';
import { AIRLINE_LOGOS } from '@/config/constants';

function parseDuration(duration: string): number {
    const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?/);
    if (!match) return 0;

    const hours = parseInt(match[1] || '0', 10);
    const minutes = parseInt(match[2] || '0', 10);

    return hours * 60 + minutes;
}

function extractAirport(segment: any, type: 'departure' | 'arrival'): Airport {
    const location = segment[type];
    return {
        code: location.iataCode,
        name: location.iataCode,
        city: location.iataCode,
        country: '',
    };
}

function extractAirline(carrierCode: string, carrierName?: string): Airline {
    return {
        code: carrierCode,
        name: carrierName || AIRLINE_LOGOS[carrierCode] || carrierCode,
    };
}

function extractStopAirports(segments: any[]): Airport[] {
    if (segments.length <= 1) return [];

    return segments.slice(0, -1).map(segment => ({
        code: segment.arrival.iataCode,
        name: segment.arrival.iataCode,
        city: segment.arrival.iataCode,
        country: '',
    }));
}

function mapCabinClass(cabin: string): 'economy' | 'business' | 'first' {
    const cabinLower = cabin.toLowerCase();
    if (cabinLower.includes('business')) return 'business';
    if (cabinLower.includes('first')) return 'first';
    return 'economy';
}

export function normalizeAmadeusResponse(data: AmadeusResponse): Flight[] {
    const carriers = data.dictionaries?.carriers || {};

    return data.data.map((offer: AmadeusFlightOffer, index: number) => {
        const outbound = offer.itineraries[0];
        const segments = outbound.segments;
        const firstSegment = segments[0];
        const lastSegment = segments[segments.length - 1];

        const carrierCode = firstSegment.carrierCode;
        const carrierName = carriers[carrierCode];

        return {
            id: `${offer.id}-${index}`,
            origin: extractAirport(firstSegment, 'departure'),
            destination: extractAirport(lastSegment, 'arrival'),
            departureTime: firstSegment.departure.at,
            arrivalTime: lastSegment.arrival.at,
            airline: extractAirline(carrierCode, carrierName),
            flightNumber: firstSegment.number,
            duration: parseDuration(outbound.duration),
            stops: segments.length - 1,
            stopDetails: extractStopAirports(segments),
            price: parseFloat(offer.price.total),
            currency: offer.price.currency,
            cabinClass: mapCabinClass(offer.travelerPricings[0]?.fareDetailsBySegment[0]?.cabin || 'ECONOMY'),
            availableSeats: offer.numberOfBookableSeats,
            _raw: offer,
        };
    });
}
