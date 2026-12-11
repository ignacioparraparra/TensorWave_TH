import { getHistoricalPrices, getMarketOverview } from "@/app/services/alphaVantage/stocks";
import { Suspense } from "react";
import { io } from "next/cache";

import MarketDashboard from "./components/dashboard/MarketDashboard";
import MarketChart from "./components/chart/MarketChart";
import LoadingIndicator from "./components/shared/LoadingIndicator";

function DashboardChartStatus({ loading = false }: { loading?: boolean }) {
    return (
        <div
            role={loading ? undefined : "status"}
            className="grid h-[var(--chart-height)] w-full place-items-center rounded-card border-2 border-border-accent bg-primary p-4 text-center text-text-secondary shadow-card"
        >
            {loading ? <LoadingIndicator message="Loading SPY chart..." embedded /> : "SPY chart unavailable"}
        </div>
    );
}

async function DashboardChart() {
    await io();

    const historicalPrices = await getHistoricalPrices("SPY").catch(error => {
        console.error("Failed to load SPY chart", error);
        return [];
    });
    const latestPrice = historicalPrices.at(-1)?.price;

    if (latestPrice === undefined) {
        return <DashboardChartStatus />;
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
                <Suspense fallback={<DashboardChartStatus loading />}>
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
