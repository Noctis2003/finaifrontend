"use client";

import StockPrice from "@/app/components/StockPrice";

interface WatchlistItem {
  symbol: string;
  name: string;
}

interface WatchlistProps {
  stocks?: WatchlistItem[];
}

export default function Watchlist({
  stocks = [
    { symbol: "AAPL", name: "Apple Inc." },
    { symbol: "MSFT", name: "Microsoft Corp." },
    { symbol: "GOOGL", name: "Alphabet Inc." },
    { symbol: "AMZN", name: "Amazon.com Inc." },
    { symbol: "TSLA", name: "Tesla Inc." },
    { symbol: "NVDA", name: "NVIDIA Corp." },
  ],
}: WatchlistProps) {
  return (
    <section className="mb-8">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        📈 Stock Watchlist
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stocks.map((stock) => (
          <div
            key={stock.symbol}
            className="bg-slate-800 border border-slate-700 rounded-lg p-4 hover:border-slate-600 transition"
          >
            <StockPrice symbol={stock.symbol} name={stock.name} />
          </div>
        ))}
      </div>
    </section>
  );
}
