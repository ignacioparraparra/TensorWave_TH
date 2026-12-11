import { Suspense } from "react";
import { io } from "next/cache";

import { getStockDetails } from "@/app/services/alphaVantage/stocks";

import MarketChart from "@/app/components/chart/MarketChart";
import StockHeader from "@/app/components/stocks/StockHeader";
import StockStatistics from "@/app/components/stocks/StockStatistics";
import CompanyOverview from "@/app/components/stocks/CompanyOverview";
import LoadingIndicator from "@/app/components/shared/LoadingIndicator";

interface PageProps {
    params: Promise<{ ticker: string }>;
}

async function StockData({ params }: PageProps) {
    await io();

    const { ticker } = await params;

    const stock = await getStockDetails(ticker.toUpperCase());

    const historicalPrices = stock.historicalPrices
        .map(point => ({
            date: point.date,
            price: point.close,
            volume: point.volume,
            changePercent: point.changePercent
        }))
        .sort((a, b) => a.date.localeCompare(b.date));

    return (
        <div className="flex flex-col gap-6 w-full min-w-0">

            <StockHeader
                ticker={stock.ticker}
                name={stock.name}
                exchange={stock.exchange}
                logoURL={stock.logoUrl}
            />

            <MarketChart
                ticker={stock.ticker}
                price={stock.latestPrice.close}
                change={stock.change}
                changePercent={stock.changePercent}
                data={historicalPrices}
                variant="expanded"
            />

            <StockStatistics stock={stock} />

            <CompanyOverview stock={stock} />

        </div>
    );
}

export default function StockPage({ params }: PageProps) {
    return (
        <main className="
    bg-primary text-text-primary
    w-full max-w-[970px] min-w-0
    mx-auto px-4 md:px-6
    pt-6 pb-16
">
            <Suspense
                fallback={
                    <LoadingIndicator message="Retrieving stock details..." />
                }
            >
                <StockData params={params} />
            </Suspense>
        </main>
    );
}
