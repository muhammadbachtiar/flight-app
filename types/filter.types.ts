export type StopOption = 'all' | 'nonstop' | '1+';

export interface AirlineOption {
    code: string;
    name: string;
    count: number;
}

export interface FilterState {
    priceRange: {
        min: number;
        max: number;
        current: [number, number];
    };
    stops: {
        selected: StopOption;
        options: StopOption[];
    };
    airlines: {
        selected: string[];
        available: AirlineOption[];
    };
}
