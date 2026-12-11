import { alphaFetch } from "./client";
import { StockDetails, DailyPrice, PriceData } from "./types";

export async function searchTicker(ticker : string) {
    return alphaFetch({
        function: "SYMBOL_SEARCH",
        keywords: ticker
    });
}

export async function getTimeSeriesDailyData(ticker : string) {
    return alphaFetch({
        function: "TIME_SERIES_DAILY",
        symbol: ticker
    })
}

export async function getCompanyLogo(ticker : string) {
    return alphaFetch({
        function: "COMPANY_LOGO",
        symbol: ticker
    })
}

export async function getCompanyOverview(ticker : string) {
    return alphaFetch({
        function: "OVERVIEW",
        symbol: ticker
    })
}

export async function getStockDetails(ticker : string) {
    const price = await getTimeSeriesDailyData(ticker);
    const overview = await getCompanyOverview(ticker);
    const logos = await getCompanyLogo(ticker);

    const timeSeries: Record<string, DailyPrice> =
        price["Time Series (Daily)"];

    const historicalPrices: PriceData[] = Object.entries(timeSeries)
        .map(([date, data]) => ({
            date,
            open: Number(data["1. open"]),
            high: Number(data["2. high"]),
            low: Number(data["3. low"]),
            close: Number(data["4. close"]),
            volume: Number(data["5. volume"])
        }))
        .sort((a, b) => a.date.localeCompare(b.date));

    if (historicalPrices.length < 2) {
        throw new Error("Insufficient historical data");
    }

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
        logoURL_SVG: logos['logo_url_svg'],
        historicalPrices: historicalPrices,
        latestPrice: latestPrice,
        change: change,
        changePercent: changePercent 
    }

    return stock;
}