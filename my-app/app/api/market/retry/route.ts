import { loadStockSummaries } from "@/app/services/alphaVantage/stocks";
import { FEATURED_TICKERS } from "@/config/stocks";

export async function POST(request: Request) {
    const tickers: unknown = await request.json().catch(() => null);

    if (
        !Array.isArray(tickers) ||
        tickers.length === 0 ||
        tickers.length > FEATURED_TICKERS.length ||
        tickers.some(ticker => typeof ticker !== "string" || !FEATURED_TICKERS.includes(ticker))
    ) {
        return Response.json({ error: "Expected a list of featured tickers." }, { status: 400 });
    }

    return Response.json(await loadStockSummaries([...new Set<string>(tickers)]));
}
