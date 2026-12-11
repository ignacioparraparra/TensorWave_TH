import HighlightRow from "./HighlightRow";
import type { StockSummary } from "@/app/services/alphaVantage/types";

interface MarketHighlightsProps {
    stocks: StockSummary[];
}

export default function MarketHighlights({
    stocks
}: MarketHighlightsProps) {

    const gainers = stocks.filter(stock => stock.change > 0);
    const decliners = stocks.filter(stock => stock.change < 0);
    const flat = stocks.filter(stock => stock.change === 0);

    const topGainer = gainers.reduce<StockSummary | null>(
        (best, stock) =>
            !best || stock.change > best.change ? stock : best,
        null
    );

    const topDecliner = decliners.reduce<StockSummary | null>(
        (worst, stock) =>
            !worst || stock.change < worst.change ? stock : worst,
        null
    );

    return (
        <section className="flex flex-col w-full
                            bg-primary rounded-card
                            border-2 border-border-accent
                            shadow-card">

            <h2 className="text-row font-bold tracking-wide p-6
                           border-b-2 border-border-accent">
                Today's Highlights
            </h2>

            <div className="flex flex-col gap-4 p-6">

                <p className="text-body text-text-secondary">
                    {gainers.length} up · {decliners.length} down · {flat.length} flat
                </p>

                {topGainer && (
                    <HighlightRow
                        ticker={topGainer.ticker}
                        label="Top gainer"
                        change={topGainer.change}
                    />
                )}

                {topGainer && topDecliner && (
                    <hr className="border-border-accent" />
                )}

                {topDecliner && (
                    <HighlightRow
                        ticker={topDecliner.ticker}
                        label="Top decliner"
                        change={topDecliner.change}
                    />
                )}

            </div>
        </section>
    );
}