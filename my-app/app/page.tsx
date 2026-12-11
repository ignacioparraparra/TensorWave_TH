import { getHistoricalPrices, getMarketOverview } from "@/app/services/alphaVantage/stocks";
import { Suspense } from "react";
import { io } from "next/cache";

import TickerList from "./components/dashboard/TickerList";
import MarketHighlights from "./components/dashboard/MarketHighlights";
import MarketChart from "./components/dashboard/chart/MarketChart";

const mockPrices = Array.from({ length: 366 }, (_, i) => {
    const date = new Date(Date.UTC(2025, 11, 10 + i));

    return {
        date: date.toISOString().split("T")[0],
        price: 380 + i * 0.28 + Math.sin(i * 0.4) * 8
    };
});

async function MarketData() {
    await io();

    const [stocks, historicalPrices] = await Promise.all([
        getMarketOverview(),
        getHistoricalPrices("SPY")
    ]);

    const latestPrice = historicalPrices[historicalPrices.length - 1]?.price;

    return (
        <div className="grid grid-cols-1 md:grid-cols-[531fr_419fr]
                        gap-5 w-full max-w-[970px] items-start">

            {/* Left column */}
            <div className="flex flex-col gap-6">
            <div className="w-full max-w-[531px]">
                {latestPrice !== undefined && (
                    <MarketChart
                        ticker="SPY"
                        price={latestPrice}
                        data={historicalPrices}
                    />
                )}
            </div>
                <MarketHighlights stocks={stocks} />
            </div>

            {/* Right column */}
            <div className="flex flex-col">
                <TickerList stocks={stocks} />
            </div>

        </div>
    );
}

export default function HomePage() {
    return (
        <main className="min-h-screen bg-primary text-text-primary
                         flex justify-center p-10">

            <Suspense fallback={<p>Loading market data...</p>}>
                <MarketData />
            </Suspense>

        </main>
    );
}