export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
}

export interface Airline {
  code: string;
  name: string;
  logo?: string;
}

export interface Flight {
  id: string;
  origin: Airport;
  destination: Airport;
  departureTime: string;
  arrivalTime: string;
  airline: Airline;
  flightNumber: string;
  duration: number;
  stops: number;
  stopDetails?: Airport[];
  price: number;
  currency: string;
  cabinClass: 'economy' | 'business' | 'first';
  availableSeats: number;
  _raw?: any;
}
