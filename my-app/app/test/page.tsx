import { getStockDetails, getMarketOverview } from "@/app/services/alphaVantage/stocks";
import { Suspense } from "react";
import { io } from "next/cache";

async function MarketData() {
    await io();
    const stocks = await getMarketOverview();
    return <pre>{JSON.stringify(stocks, null, 2)}</pre>
}

export default async function TestPage() {
    return (
        <Suspense fallback={<p>Loading market data...</p>}>
            <MarketData />
        </Suspense>
    )
}
