import TickerRow from "./TickerRow";
import type { StockSummary } from "@/app/services/alphaVantage/types";

export default function TickerList({
    stocks
}: {
    stocks: StockSummary[];
}) {
    return (
        <section className="w-full rounded-[20px] border-2 border-[#616161] p-3">

            <div className="flex justify-between px-3 py-2 text-[#adadad]">
                <span>Ticker</span>
                <span>Price</span>
            </div>

            <div className="flex flex-col gap-2">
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