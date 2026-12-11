import { alphaFetch } from "./client";
import type { DailyPrice, MarketOverview, PriceData, PricePoint, StockDetails, StockSummary } from "./types";
import { FEATURED_TICKERS } from "@/config/stocks";
import { cacheLife, cacheTag } from "next/cache";

export async function searchTicker(ticker: string) {
    return alphaFetch({
        function: "SYMBOL_SEARCH",
        keywords: ticker
    });
}

export async function getTimeSeriesDailyData(
    ticker: string
) {
    "use cache: remote";

    cacheLife({
        stale: 3600,
        revalidate: 86400,
        expire: 604800
    });

    cacheTag(`stock-prices-${ticker}`);

    const data = await alphaFetch({
        function: "TIME_SERIES_DAILY",
        symbol: ticker.toUpperCase(),
        outputsize: "full"
    });

    const timeSeries = data["Time Series (Daily)"];

    if (!timeSeries || typeof timeSeries !== "object") {
        throw new Error(
            `Missing time series for ${ticker}`
        );
    }

    if (Object.keys(timeSeries).length < 2) {
        throw new Error(
            `Insufficient price data for ${ticker}`
        );
    }

    return data;
}

export async function getCompanyLogo(
    ticker: string
): Promise<string | undefined> {
    "use cache: remote";

    cacheLife({
        stale: 86400,
        revalidate: 2592000,
        expire: 7776000
    });

    cacheTag(`company-logo-${ticker}`);

    const data = await alphaFetch({
        function: "COMPANY_LOGO",
        symbol: ticker.toUpperCase()
    });

    return data.logo_url_svg ||
           data.logo_url_png ||
           undefined;
}

export async function getCompanyOverview(
    ticker: string
) {
    "use cache: remote";

    cacheLife({
        stale: 3600,
        revalidate: 604800,
        expire: 2592000
    });

    cacheTag(`company-overview-${ticker}`);

    const data = await alphaFetch({
        function: "OVERVIEW",
        symbol: ticker.toUpperCase()
    });

    if (!data.Symbol) {
        throw new Error(
            `Missing company overview for ${ticker}`
        );
    }

    return data;
}

export async function getHistoricalPrices(
    ticker: string
): Promise<PricePoint[]> {
    const response = await getTimeSeriesDailyData(ticker);

    const timeSeries = response["Time Series (Daily)"];

    if (!timeSeries) {
        throw new Error(`Missing historical data for ${ticker}`);
    }

    return Object.keys(timeSeries)
        .sort()
        .map((date, index, dates) => {
            const price = Number(timeSeries[date]["4. close"]);
            const previous = timeSeries[dates[index - 1]];
            const previousClose = Number(previous?.["4. close"]);

            return {
                date,
                price,
                changePercent: Number.isFinite(previousClose) && previousClose !== 0
                    ? ((price - previousClose) / previousClose) * 100
                    : null
            };
        })
        .slice(-366)
}

export async function getStockSummary(ticker: string): Promise<StockSummary> {

    const price = await getTimeSeriesDailyData(ticker);

    const timeSeries: Record<string, DailyPrice> =
        price["Time Series (Daily)"];

    const dates = Object.keys(timeSeries).sort().reverse();

    if (dates.length < 2) {
        throw new Error(`Insufficient price data for ${ticker}`);
    }

    const current = Number(timeSeries[dates[0]]["4. close"]);
    const previous = Number(timeSeries[dates[1]]["4. close"]);

    return {
        ticker,
        price: current,
        change: ((current - previous) / previous) * 100
    };
}

export async function loadStockSummaries(tickers: string[]): Promise<MarketOverview> {
    const results = await Promise.allSettled(
        tickers.map(ticker => getStockSummary(ticker))
    );

    const missingTickers: string[] = [];
    const stocks = results.flatMap((result, index) => {
        if (result.status === "fulfilled") {
            return [result.value];
        }

        const ticker = tickers[index];
        missingTickers.push(ticker);
        console.error(`[FAILED] ${ticker}`, result.reason);
        return [];
    });

    return { stocks, missingTickers };
}

export async function getMarketOverview(): Promise<MarketOverview> {
    "use cache: remote";

    const overview = await loadStockSummaries(FEATURED_TICKERS);

    cacheLife({
        stale: 60,
        revalidate: overview.missingTickers.length === 0 ? 86400 : 300,
        expire: 604800
    });

    return overview;
}

export async function getStockDetails(ticker: string): Promise<StockDetails> {
    "use cache: remote";

    cacheLife({
        stale: 3600,
        revalidate: 86400,
        expire: 604800
    });

    cacheTag(`stock-details-${ticker}`);
    
    const [price, overview, logoURL] = await Promise.all([
        getTimeSeriesDailyData(ticker),
        getCompanyOverview(ticker),
        getCompanyLogo(ticker)
    ]);

    const timeSeries: Record<string, DailyPrice> =
        price["Time Series (Daily)"];

    const sortedPrices = Object.entries(timeSeries)
        .map(([date, data]) => ({
            date,
            open: Number(data["1. open"]),
            high: Number(data["2. high"]),
            low: Number(data["3. low"]),
            close: Number(data["4. close"]),
            volume: Number(data["5. volume"])
        }))
        .sort((a, b) => a.date.localeCompare(b.date));

    const historicalPrices: PriceData[] = sortedPrices.map(
        (current, index, arr) => {
            if (index === 0) {
                return {
                    ...current,
                    change: null,
                    changePercent: null
                };
            }

            const previous = arr[index - 1];
            const change = current.close - previous.close;

            return {
                ...current,
                change,
                changePercent: (change / previous.close) * 100
            };
        }
    );

    const latestPrice = historicalPrices[historicalPrices.length - 1];
    const previousPrice = historicalPrices[historicalPrices.length - 2];

    const change = latestPrice.close - previousPrice.close;
    const changePercent = (change / previousPrice.close) * 100;

    const stock: StockDetails = {
        ticker: ticker,
        name: overview['Name'],
        industry: overview['Industry'],
        sector: overview['Sector'],
        exchange: overview['Exchange'],
        description: overview['Description'],
        assetType: overview['AssetType'],
        marketCap: overview['MarketCapitalization'],
        historicalPrices: historicalPrices,
        latestPrice: latestPrice,
        change: change,
        changePercent: changePercent,
        logoUrl: logoURL
    }

    return stock;
}
