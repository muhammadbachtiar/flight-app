export interface SearchParams {
    origin: string;
    destination: string;
    date: string;
    adults?: number;
}

export interface AmadeusAuthResponse {
    access_token: string;
    expires_in: number;
    token_type: string;
}

export interface AmadeusSegment {
    departure: {
        iataCode: string;
        terminal?: string;
        at: string;
    };
    arrival: {
        iataCode: string;
        terminal?: string;
        at: string;
    };
    carrierCode: string;
    number: string;
    aircraft: {
        code: string;
    };
    duration: string;
    id: string;
    numberOfStops: number;
}

export interface AmadeusItinerary {
    duration: string;
    segments: AmadeusSegment[];
}

export interface AmadeusPrice {
    currency: string;
    total: string;
    base: string;
    fees?: Array<{
        amount: string;
        type: string;
    }>;
    grandTotal: string;
}

export interface AmadeusTravelerPricing {
    travelerId: string;
    fareOption: string;
    travelerType: string;
    price: AmadeusPrice;
    fareDetailsBySegment: Array<{
        segmentId: string;
        cabin: 'ECONOMY' | 'PREMIUM_ECONOMY' | 'BUSINESS' | 'FIRST';
        fareBasis: string;
        class: string;
        includedCheckedBags: {
            quantity: number;
        };
    }>;
}

export interface AmadeusFlightOffer {
    type: string;
    id: string;
    source: string;
    instantTicketingRequired: boolean;
    nonHomogeneous: boolean;
    oneWay: boolean;
    lastTicketingDate: string;
    numberOfBookableSeats: number;
    itineraries: AmadeusItinerary[];
    price: AmadeusPrice;
    pricingOptions: {
        fareType: string[];
        includedCheckedBagsOnly: boolean;
    };
    validatingAirlineCodes: string[];
    travelerPricings: AmadeusTravelerPricing[];
}

export interface AmadeusResponse {
    meta: {
        count: number;
        links?: {
            self: string;
        };
    };
    data: AmadeusFlightOffer[];
    dictionaries?: {
        locations?: Record<string, any>;
        aircraft?: Record<string, any>;
        currencies?: Record<string, any>;
        carriers?: Record<string, string>;
    };
}
