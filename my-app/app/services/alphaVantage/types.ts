// Summarized ticker info for homepage
export interface StockSummary {
    ticker: string;
    price: number;
    change: number;
}

export interface MarketOverview {
    stocks: StockSummary[];
    missingTickers: string[];
}

export interface PricePoint {
    date: string;
    price: number;
    changePercent?: number | null;
}

// Detailed ticker info
export interface StockDetails {
    ticker: string;
    name: string;
    industry: string;
    sector: string;
    exchange: string;
    description: string;
    assetType: string;
    marketCap: number;
    historicalPrices: PriceData[];
    latestPrice: PriceData;
    change: number;
    changePercent: number;
    logoUrl?: string;
}

// Raw Alpha Vantage response
export interface DailyPrice {
    "1. open": string;
    "2. high": string;
    "3. low": string;
    "4. close": string;
    "5. volume": string;
}

// Normalized price data
export interface PriceData {
    date: string;
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
    change: number | null;
    changePercent: number | null;
}
