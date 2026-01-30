import axios from 'axios';

const amadeusClient = axios.create({
    baseURL: process.env.AMADEUS_API_URL || 'https://test.api.amadeus.com',
    headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
    },
});

let cachedToken: string | null = null;
let tokenExpiry: number = 0;

export async function getAccessToken(): Promise<string> {
    if (cachedToken && Date.now() < tokenExpiry) {
        return cachedToken;
    }

    const params = new URLSearchParams();
    params.append('grant_type', 'client_credentials');
    params.append('client_id', process.env.AMADEUS_API_KEY || '');
    params.append('client_secret', process.env.AMADEUS_API_SECRET || '');

    const response = await axios.post(
        `${process.env.AMADEUS_API_URL}/v1/security/oauth2/token`,
        params,
        {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
        }
    );

    cachedToken = response.data.access_token;
    tokenExpiry = Date.now() + (response.data.expires_in - 60) * 1000;

    return cachedToken || '';
}

export async function searchFlights(params: {
    originLocationCode: string;
    destinationLocationCode: string;
    departureDate: string;
    adults: number;
}) {
    const token = await getAccessToken();

    const response = await amadeusClient.get('/v2/shopping/flight-offers', {
        params,
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
}

export default amadeusClient;
