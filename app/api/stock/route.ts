import { NextRequest, NextResponse } from "next/server";

interface FinnskyQuote {
  c?: number; // Current price
  d?: number; // Change
  dp?: number; // Percent change
  h?: number; // High
  l?: number; // Low
  o?: number; // Open
  pc?: number; // Previous close
  t?: number; // Timestamp
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const symbol = searchParams.get("symbol");

    if (!symbol) {
      return NextResponse.json(
        { error: "Symbol parameter is required" },
        { status: 400 }
      );
    }

    const finnhubKey = process.env.FINNHUB_API_KEY;
    if (!finnhubKey) {
      return NextResponse.json(
        { error: "Finnhub API key not configured" },
        { status: 500 }
      );
    }

    // Fetch quote from Finnhub REST API
    const response = await fetch(
      `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${finnhubKey}`
    );

    if (!response.ok) {
      console.error(`Finnhub API error for ${symbol}:`, response.status, response.statusText);
      return NextResponse.json(
        { error: "Failed to fetch stock data" },
        { status: response.status }
      );
    }

    const data: FinnskyQuote = await response.json();
    
    console.log(`Fetched data for ${symbol}:`, data);

    return NextResponse.json({
      symbol,
      price: data.c ?? 0,
      change: data.d ?? 0,
      changePercent: data.dp ?? 0,
      high: data.h,
      low: data.l,
      open: data.o,
      previousClose: data.pc,
      timestamp: data.t,
    });
  } catch (error) {
    console.error("Stock API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
