# Flight Search Engine - Setup Guide

## Prerequisites
- Node.js 18 or higher
- npm or yarn
- Amadeus API account (free tier available)

## Step-by-Step Setup

### 1. Get Amadeus API Credentials

1. Visit [Amadeus for Developers](https://developers.amadeus.com/)
2. Create a free account
3. Go to "My Apps" → "Create New App"
4. Select **Flight Offers Search** API
5. Choose **Test** environment (free tier)
6. Copy your **API Key** and **API Secret**

### 2. Configure Environment Variables

1. Copy the example environment file:
   ```bash
   cp .env.example .env.local
   ```

2. Open `.env.local` and add your credentials:
   ```env
   AMADEUS_API_KEY=your_actual_api_key_here
   AMADEUS_API_SECRET=your_actual_api_secret_here
   AMADEUS_API_URL=https://test.api.amadeus.com
   ```

### 3. Install Dependencies

```bash
npm install
```

This will install:
- Next.js 16
- React 19
- Ant Design
- React Query
- Recharts
- Axios
- dayjs

### 4. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### 5. Test the Application

Try searching for flights:
- **From**: JFK (New York)
- **To**: LAX (Los Angeles)
- **Date**: Any future date

## Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint
npm run type-check # Run TypeScript compiler check
```

## Troubleshooting

### API Authentication Failed
- Check that your API credentials are correct in `.env.local`
- Ensure you selected the Test environment when creating the app
- Verify the API Key has Flight Offers Search enabled

### No Flights Found
- The test API has limited flight data
- Try different airport combinations
- Try different dates
- Popular routes: JFK↔LAX, LHR↔CDG, SIN↔CGK

### Rate Limit Exceeded
- Free tier allows ~2000 calls per month
- Wait a few minutes before trying again
- Consider upgrading to paid tier if needed

### Build Errors
- Run `npm run type-check` to see TypeScript errors
- Ensure all dependencies are installed: `npm install`
- Clear cache: `rm -rf .next` and rebuild

### Port Already in Use
- Default port is 3000
- Change port: `npm run dev -- -p 3001`
- Or kill the process using port 3000

## Project Structure

```
flight-app/
├── app/                # Next.js App Router
├── components/         # React components
├── contexts/          # React Context providers
├── hooks/             # Custom React hooks
├── services/          # Business logic services
├── types/             # TypeScript definitions
├── config/            # App configuration
├── lib/               # Third-party integrations
└── public/            # Static assets
```

## Development Tips

1. **Hot Reload**: Changes auto-reload in development
2. **Type Safety**: Use TypeScript for everything
3. **Component Preview**: Use Ant Design Storybook for components
4. **API Testing**: Use Postman or curl to test `/api/flights`
5. **Mobile Testing**: Use browser dev tools responsive mode

## Production Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

Add environment variables in Vercel dashboard.

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t flight-app .
docker run -p 3000:3000 --env-file .env.local flight-app
```

## Support

For issues related to:
- **Amadeus API**: Check [Amadeus Documentation](https://developers.amadeus.com/self-service)
- **Next.js**: See [Next.js Docs](https://nextjs.org/docs)
- **Ant Design**: Visit [Ant Design Docs](https://ant.design/)

## License

MIT
