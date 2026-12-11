import TickerRow from "./TickerRow";
import type { StockSummary } from "@/app/services/alphaVantage/types";

interface TickerListProps {
    stocks: StockSummary[];
    status: string;
}

export default function TickerList({
    stocks,
    status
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
            <p role="status" className="px-3 text-sm text-text-secondary">
                {status && <span className="block pt-2">{status}</span>}
            </p>
        </section>
    );
}
