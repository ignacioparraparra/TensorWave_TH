import { getHistoricalPrices, getMarketOverview } from "@/app/services/alphaVantage/stocks";
import { Suspense } from "react";
import { io } from "next/cache";

import TickerList from "./components/dashboard/TickerList";
import MarketHighlights from "./components/dashboard/MarketHighlights";
import MarketChart from "./components/chart/MarketChart";
import LoadingIndicator from "./components/shared/LoadingIndicator";

async function MarketData() {
    await io();

    const [stocks, historicalPrices] = await Promise.all([
        getMarketOverview(),
        getHistoricalPrices("SPY")
    ]);

    const latestPrice = historicalPrices[historicalPrices.length - 1]?.price;

    return (
        <div className="grid grid-cols-1 md:grid-cols-[531fr_419fr]
                gap-5 w-full max-w-[970px] items-stretch">
            {/* Left column */}
            <div className="flex flex-col gap-6 min-w-0">

                <MarketChart
                    ticker="SPY"
                    price={latestPrice}
                    data={historicalPrices}
                    variant="expanded"
                />

                <MarketHighlights stocks={stocks} />

            </div>

            {/* Right column */}
            <div className="flex flex-col min-w-0">
                <TickerList stocks={stocks} />
            </div>
        </div>
    );
}

export default function HomePage() {
    return (
        <main className="bg-primary text-text-primary
                 flex justify-center items-start
                 px-6 pt-6 pb-16">


            <Suspense fallback={<LoadingIndicator/>}>
                <MarketData />
            </Suspense>

        </main>
    );
}