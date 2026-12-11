import { getStockDetails, getMarketOverview } from "@/app/services/alphaVantage/stocks";
import { Suspense } from "react";
import { io } from "next/cache";

interface PageProps {
    params: Promise<{ticker:string}>;
}

async function StockData({params}: PageProps) {
    await io();

    const {ticker} = await params;

    const stock = await getStockDetails(ticker);
    return <pre>{JSON.stringify(stock, null, 2)}</pre>
}

export default async function StockPage({params}: PageProps) {
    return (
        <Suspense fallback={<p>Loading market data...</p>}>
            <StockData params={params}/>
        </Suspense>
    )
}