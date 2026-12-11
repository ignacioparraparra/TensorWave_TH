import TickerRow from "./TickerRow";
import type { StockSummary } from "@/app/services/alphaVantage/types";

interface TickerListProps {
    stocks: StockSummary[];
}

export default function TickerList({
    stocks
}: TickerListProps) {
    return (
<section className="
    flex-1 w-full
    bg-primary rounded-card
    border-2 border-border-accent
    shadow-card p-3
">
            <div className="
                flex
                items-center
                justify-between
                px-3
                h-[34px]
                text-caption
                text-text-secondary
            ">
                <span>Ticker</span>
                <span>Price</span>
            </div>

            <div className="divide-y divide-border-accent/20">
                {stocks.map(stock => (
                    <TickerRow
                        key={stock.ticker}
                        ticker={stock.ticker}
                        price={stock.price}
                    />
                ))}
            </div>
        </section>
    );
}