# Real-time Stock Price Configuration

## Environment Variables Required

### Finnhub API (for real-time stock prices)
1. Get your free API key from https://finnhub.io
2. Add these to your `.env.local` file:

```
NEXT_PUBLIC_FINNHUB_KEY=your_public_key_here
FINNHUB_API_KEY=your_api_key_here
```

## Features Implemented

### StockPrice Component (`app/components/StockPrice.tsx`)
- Real-time WebSocket connection to Finnhub
- Displays current price, change %, and last update time
- Automatic reconnection handling
- Loading and error states

### Stock API Route (`app/api/stock/route.ts`)
- Fetches initial stock quote data
- Returns price, change, and change percentage
- Supports any stock symbol via query parameter: `?symbol=AAPL`

### Watchlist Component (`app/components/Watchlist.tsx`)
- Displays multiple stocks in real-time
- Customizable stock list
- Grid layout with responsive design
- Default stocks: AAPL, GOOGL, MSFT, AMZN, TSLA, META, NVDA

### Dashboard Integration (`app/dashboard/page.tsx`)
- Integrated real-time watchlist
- Live price updates as you browse
- Green/red indicators for gains/losses

## Usage Examples

### Using the Watchlist Component
```tsx
import Watchlist from '@/app/components/Watchlist';

export default function MyPage() {
  const myStocks = [
    { symbol: 'AAPL', name: 'Apple Inc.' },
    { symbol: 'TSLA', name: 'Tesla Inc.' },
  ];
  
  return <Watchlist stocks={myStocks} />;
}
```

### Using the StockPrice Component
```tsx
import StockPrice from '@/app/components/StockPrice';

export default function MyPage() {
  return (
    <StockPrice symbol="AAPL" name="Apple Inc." />
  );
}
```

### API Usage
```bash
curl "http://localhost:3000/api/stock?symbol=AAPL"
# Returns: { symbol: "AAPL", price: 150.25, change: 1.50, changePercent: 1.01, ... }
```

## Supported Stock Symbols
All stocks supported by Finnhub are available. Popular examples:
- US Stocks: AAPL, GOOGL, MSFT, AMZN, TSLA, META, NVDA, IBM, INTEL
- European: SAP, ASML, NESN
- Asian: TSM (Taiwan), 0700.HK (Hong Kong)

See: https://finnhub.io/docs/api/quote
