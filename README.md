# Flight Search Engine

A modern flight search application built with Next.js, showcasing advanced filtering, real-time data visualization, and responsive design.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Ant Design** - UI component library
- **React Query** - Server state management
- **Recharts** - Data visualization
- **Amadeus API** - Flight data

## Features

### Core Functionality
- ✈️ Flight search with origin, destination, and date
- 🔍 Real-time multi-filter system:
  - Price range slider
  - Stop filter (non-stop, 1+ stops)
  - Airline multi-select
- 📊 Live price distribution chart (updates with filters)
- ⭐ Automatic cheapest flight highlighting
- 📱 Fully responsive design (mobile & desktop)

### UX Polish
- 💀 Loading skeletons
- ❌ Error state handling
- 📭 Empty state with quick actions
- 🔄 Reset filters functionality
- 🎨 Clean, modern UI with smooth transitions

## Getting Started

### Prerequisites
- Node.js 18+ installed
- Amadeus API credentials (free tier available)

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd flight-app
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables

Create a `.env.local` file in the root directory:

```env
AMADEUS_API_KEY=your_api_key_here
AMADEUS_API_SECRET=your_api_secret_here
AMADEUS_API_URL=https://test.api.amadeus.com
```

To get your API credentials:
- Sign up at [Amadeus for Developers](https://developers.amadeus.com/)
- Create a new app in the test environment
- Copy your API Key and API Secret

4. Run the development server
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
flight-app/
├── app/
│   ├── api/flights/          # API route handler (proxy to Amadeus)
│   ├── layout.tsx            # Root layout with providers
│   ├── page.tsx              # Main search page
│   └── globals.css           # Global styles
├── components/
│   ├── search/               # Search form components
│   ├── filters/              # Filter panel and controls
│   ├── results/              # Flight list and cards
│   ├── charts/               # Price distribution chart
│   └── ui/                   # Utility components
├── contexts/
│   └── FilterContext.tsx     # Filter state management
├── hooks/
│   ├── useFlightSearch.ts    # React Query flight search
│   ├── useFilters.ts         # Filter state hook
│   └── useFilteredFlights.ts # Filtering logic
├── services/
│   └── transform.service.ts  # API data normalization
├── types/
│   ├── flight.types.ts       # Flight data models
│   ├── filter.types.ts       # Filter state types
│   └── api.types.ts          # API contracts
├── config/
│   └── constants.ts          # App constants
└── lib/
    └── amadeus.ts            # Amadeus API client
```

## Architecture Highlights

### Data Flow
1. User submits search → React Query mutation
2. Request proxied through Next.js API route
3. Amadeus API called with OAuth2 authentication
4. Response normalized to clean data model
5. Raw data cached in React Query
6. Filters applied via useMemo (derived state)
7. Both flight list and chart consume filtered data

### State Management
- **Server State**: React Query (flight data, loading, errors)
- **UI State**: React Context (filters)
- **Derived State**: useMemo (filtered results, chart data)

### Key Design Decisions
- No filter state duplication - single source of truth
- Real-time filtering without debouncing (performant with memoization)
- Data transformation on server (lighter client bundle)
- Responsive-first approach (mobile drawer for filters)

## API Integration

The app uses the Amadeus Self-Service API (test environment). Key endpoints:
- `POST /v1/security/oauth2/token` - Authentication
- `GET /v2/shopping/flight-offers` - Flight search

Data is normalized from Amadeus's complex nested structure to a flat, type-safe model.

## Responsive Design

- **Desktop**: Side-by-side filter panel and results
- **Mobile**: Bottom drawer for filters, stacked layout
- **Breakpoints**: Tailwind default (768px for md, 1024px for lg)

## Development Notes

### Environment
- Development server runs on port 3000
- API routes are server-side only (API keys never exposed)
- Hot reload enabled for all components

### Testing Search
Use these sample airport codes:
- JFK (New York)
- LAX (Los Angeles)
- LHR (London)
- CDG (Paris)
- SIN (Singapore)
- CGK (Jakarta)

### Known Limitations
- Round-trip searches not supported (one-way only)
- Test API may have limited flight availability
- Rate limits apply (2000 calls/month on free tier)

## Future Enhancements

- [ ] Round-trip flight searches
- [ ] Date range with calendar view
- [ ] Sort options (price, duration, departure time)
- [ ] Flight detail modal with full itinerary
- [ ] Comparison mode (select multiple flights)
- [ ] Price alerts and tracking
- [ ] Recent searches history
- [ ] Print/export itinerary

## License

MIT

---

Built as a technical assessment showcasing frontend engineering skills, state management patterns, and product thinking.
