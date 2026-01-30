import { NextRequest, NextResponse } from 'next/server';
import { searchFlights } from '@/lib/amadeus';
import { normalizeAmadeusResponse } from '@/services/transform.service';
import { MOCK_FLIGHTS } from '@/lib/mockData';

const USE_MOCK_DATA = process.env.AMADEUS_API_KEY === 'your_api_key_here' ||
    !process.env.AMADEUS_API_KEY;

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const origin = searchParams.get('origin');
        const destination = searchParams.get('destination');
        const date = searchParams.get('date');
        const adults = parseInt(searchParams.get('adults') || '1', 10);

        if (!origin || !destination || !date) {
            return NextResponse.json(
                { error: 'Missing required parameters: origin, destination, date' },
                { status: 400 }
            );
        }

        if (USE_MOCK_DATA) {
            console.log('⚠️ Using mock data - Add Amadeus API credentials to .env.local');
            return NextResponse.json({
                data: MOCK_FLIGHTS,
                meta: {
                    count: MOCK_FLIGHTS.length,
                    mock: true,
                }
            });
        }

        const rawData = await searchFlights({
            originLocationCode: origin,
            destinationLocationCode: destination,
            departureDate: date,
            adults,
        });

        const flights = normalizeAmadeusResponse(rawData);

        return NextResponse.json({
            data: flights,
            meta: {
                count: flights.length,
            }
        });
    } catch (error: any) {
        console.error('Flight search error:', error.response?.data || error.message);

        if (error.response?.status === 401) {
            return NextResponse.json(
                { error: 'API authentication failed. Check your credentials in .env.local' },
                { status: 401 }
            );
        }

        if (error.response?.status === 429) {
            return NextResponse.json(
                { error: 'Rate limit exceeded. Please try again later.' },
                { status: 429 }
            );
        }

        return NextResponse.json(
            { error: 'Failed to search flights. Please try again.' },
            { status: 500 }
        );
    }
}
