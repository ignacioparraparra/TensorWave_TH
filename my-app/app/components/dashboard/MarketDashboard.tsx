"use client";

import { useEffect, useState, type ReactNode } from "react";
import { FEATURED_TICKERS } from "@/config/stocks";
import type { MarketOverview, StockSummary } from "@/app/services/alphaVantage/types";
import MarketHighlights from "./MarketHighlights";
import TickerList from "./TickerList";

interface MarketDashboardProps {
    overview: MarketOverview;
    chart: ReactNode;
}

export default function MarketDashboard({ overview, chart }: MarketDashboardProps) {
    const { stocks, missingTickers } = overview;
    const [retry, setRetry] = useState<MarketOverview>();

    useEffect(() => {
        if (missingTickers.length === 0) return;

        const controller = new AbortController();
        const timer = window.setTimeout(async () => {
            try {
                const response = await fetch("/api/market/retry", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(missingTickers),
                    signal: controller.signal
                });

                if (!response.ok) throw new Error("Ticker retry failed");

                const result: MarketOverview = await response.json();
                if (!controller.signal.aborted) setRetry(result);
            } catch {
                if (!controller.signal.aborted) setRetry({ stocks: [], missingTickers });
            }
        }, 2000);

        return () => {
            window.clearTimeout(timer);
            controller.abort();
        };
    }, [missingTickers]);

    const stocksByTicker = new Map(
        [...stocks, ...(retry?.stocks ?? [])].map(stock => [stock.ticker, stock])
    );
    const displayedStocks = FEATURED_TICKERS
        .map(ticker => stocksByTicker.get(ticker))
        .filter((stock): stock is StockSummary => stock !== undefined);
    const unavailable = retry?.missingTickers ?? missingTickers;

    return (
        <div className="grid grid-cols-1 md:grid-cols-[531fr_419fr] gap-5 w-full max-w-[970px] items-stretch">
            <div className="flex flex-col gap-6 min-w-0">
                {chart}
                <MarketHighlights stocks={displayedStocks} />
            </div>

            <div className="flex flex-col gap-2 min-w-0">
                <TickerList stocks={displayedStocks} />
                <p role="status" className="text-sm text-text-secondary">
                    {unavailable.length > 0 && (
                        retry
                            ? `Unavailable: ${unavailable.join(", ")}`
                            : `Retrying: ${unavailable.join(", ")}`
                    )}
                </p>
            </div>
        </div>
    );
}
