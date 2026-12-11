import { alphaFetch } from "./client";
import { StockDetails, DailyPrice, PriceData, StockSummary, PricePoint } from "./types";
import { FEATURED_TICKERS } from "@/config/stocks";

export async function searchTicker(ticker: string) {
    return alphaFetch({
        function: "SYMBOL_SEARCH",
        keywords: ticker
    });
}

export async function getTimeSeriesDailyData(ticker: string, outputsize: "compact" | "full" = "compact") {

    return alphaFetch({
        function: "TIME_SERIES_DAILY",
        symbol: ticker,
        outputsize: outputsize
    }, 3600)
}

export async function getCompanyLogo(
    ticker: string
): Promise<string | undefined> {

    const data = await alphaFetch({
        function: "COMPANY_LOGO",
        symbol: ticker
    }, 2592000);

    return data.logo_url_svg || data.logo_url_png || undefined;
}

export async function getCompanyOverview(ticker: string) {
    return alphaFetch({
        function: "OVERVIEW",
        symbol: ticker
    }, 86400)
}

export async function getHistoricalPrices(
    ticker: string
): Promise<PricePoint[]> {
    const response = await getTimeSeriesDailyData(ticker, "full");

    const timeSeries = response["Time Series (Daily)"];

    if (!timeSeries) {
        throw new Error(`Missing historical data for ${ticker}`);
    }

    return Object.keys(timeSeries)
        .sort()
        .map(date => ({
            date: date,
            price: Number(timeSeries[date]["4. close"])
        }))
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

export async function getMarketOverview(): Promise<StockSummary[]> {
    return Promise.all(FEATURED_TICKERS.map(symbol => getStockSummary(symbol)));
}

export async function getStockDetails(ticker: string): Promise<StockDetails> {
    const price = await getTimeSeriesDailyData(ticker);
    const overview = await getCompanyOverview(ticker);
    const logoURL = await getCompanyLogo(ticker);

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