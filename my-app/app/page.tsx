import { getStockDetails, getMarketOverview } from "@/app/services/alphaVantage/stocks";
import { Suspense } from "react";
import { io } from "next/cache";

import TickerRow from "@/app/components/dashboard/TickerRow"
import TickerList from "./components/dashboard/TickerList";


async function MarketData() {
    await io();
    const stocks = await getMarketOverview();
    return <TickerList stocks={stocks} />
}

export default async function TestPage() {
    return (
        // <suspense fallback={<p>loading market data...</p>}>
        //     <marketdata />
        // </suspense>

        <main className="min-h-screen bg-[#0c0c0c] text-white flex justify-center p-10">
            <div className="w-full max-w-[419px]">
                <Suspense fallback={<p>Loading stocks...</p>}>
                    <MarketData />
                </Suspense>
            </div>
        </main>
    )
}
