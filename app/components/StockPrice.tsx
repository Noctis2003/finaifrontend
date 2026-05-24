"use client";

import { useEffect, useState } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
// file created my Manjot
// this file is responsible for fetching and displaying the stock price for a given symbol. It uses a REST API endpoint to fetch the stock data and updates every 5 seconds. The component also handles loading and error states gracefully.
// The StockPrice component takes a stock symbol and name as props, fetches the current price and change percentage, and displays them in a styled card. It also shows an up or down arrow based on whether the stock price has increased or decreased.
// The component uses the useEffect hook to manage the data fetching and polling, ensuring that it cleans up properly when the component is unmounted. The UI is designed to be responsive and visually appealing, with clear indicators for price changes.
// Note: The API key is hardcoded for testing purposes. In a production environment, it should be stored securely and not exposed in client-side code.
interface StockData {
  symbol: string;
  price: number | null;
  change?: number;
  changePercent?: number;
  lastUpdate?: Date;
}

interface StockPriceProps {
  symbol: string;
  name: string;
}

export default function StockPrice({
  symbol,
  name,
}: StockPriceProps) {
  const [data, setData] = useState<StockData>({
    symbol,
    price: null,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    let pollInterval: NodeJS.Timeout | null = null;

    // Fetch stock data from REST API
    const fetchStockPrice = async () => {
      try {
        const res = await fetch(`/api/stock?symbol=${symbol}`);

        if (!res.ok) {
          throw new Error("Failed to fetch stock");
        }

        const quote = await res.json();

        if (!isMounted) return;

        setData({
          symbol,
          price: quote.price,
          change: quote.change,
          changePercent: quote.changePercent,
          lastUpdate: new Date(),
        });

        setLoading(false);
        setError(null);
      } catch (err) {
        console.error("Stock fetch error:", err);

        if (!isMounted) return;

        setError("Failed to fetch stock price");
        setLoading(false);
      }
    };

    // Initial fetch
    fetchStockPrice();

    // Poll every 5 seconds for updates
    pollInterval = setInterval(fetchStockPrice, 60000);

    // Cleanup
    return () => {
      isMounted = false;
      if (pollInterval) {
        clearInterval(pollInterval);
      }
    };
  }, [symbol]);

  if (loading) {
    return (
      <div className="text-slate-400 animate-pulse">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-400 text-sm">
        {error}
      </div>
    );
  }

  const isPositive = (data.changePercent || 0) >= 0;

  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-slate-800 bg-slate-950 p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">
            {name}
          </p>

          <p className="text-2xl font-bold text-white">
            {data.price !== null
              ? `$${data.price.toFixed(2)}`
              : "N/A"}
          </p>
        </div>

        <div
          className={`flex items-center rounded-full border px-3 py-1 text-sm font-bold ${
            isPositive
              ? "border-green-500/50 bg-slate-900 text-green-400"
              : "border-red-500/50 bg-slate-900 text-red-400"
          }`}
        >
          {isPositive ? (
            <TrendingUp className="mr-1 h-4 w-4" />
          ) : (
            <TrendingDown className="mr-1 h-4 w-4" />
          )}

          {data.changePercent?.toFixed(2) ?? "0.00"}%
        </div>
      </div>

      {data.lastUpdate && (
        <p className="text-xs text-slate-500">
          Updated:{" "}
          {data.lastUpdate.toLocaleTimeString()}
        </p>
      )}
    </div>
  );
}