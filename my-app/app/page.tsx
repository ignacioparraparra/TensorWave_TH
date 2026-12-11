import { getHistoricalPrices, getMarketOverview } from "@/app/services/alphaVantage/stocks";
import { Suspense } from "react";
import { io } from "next/cache";

import MarketDashboard from "./components/dashboard/MarketDashboard";
import MarketChart from "./components/chart/MarketChart";
import LoadingIndicator from "./components/shared/LoadingIndicator";

async function DashboardChart() {
    await io();

    const historicalPrices = await getHistoricalPrices("SPY").catch(error => {
        console.error("Failed to load SPY chart", error);
        return [];
    });
    const latestPrice = historicalPrices.at(-1)?.price;

    if (latestPrice === undefined) {
        return <p className="text-text-secondary">SPY chart unavailable</p>;
    }

    return (
        <MarketChart
            ticker="SPY"
            price={latestPrice}
            data={historicalPrices}
            variant="compact"
        />
    );
}

async function MarketData() {
    await io();
    const overview = await getMarketOverview();

    return (
        <MarketDashboard
            key={overview.missingTickers.join(",")}
            overview={overview}
            chart={
                <Suspense fallback={<LoadingIndicator message="Loading SPY chart..." />}>
                    <DashboardChart />
                </Suspense>
            }
        />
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
