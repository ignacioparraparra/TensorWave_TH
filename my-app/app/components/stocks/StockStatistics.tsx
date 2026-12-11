import StatisticItem from "./StatisticItem";
import type { StockDetails } from "@/app/services/alphaVantage/types";

interface StockStatisticsProps {
    stock: StockDetails;
}

function formatCompact(value: number): string {
    return new Intl.NumberFormat("en-US", {
        notation: "compact",
        maximumFractionDigits: 2
    }).format(value);
}

export default function StockStatistics({
    stock
}: StockStatisticsProps) {

    const latest = stock.latestPrice;

    const previousClose = latest.close - stock.change;

    const statistics = [
        {
            label: "Market cap",
            value: `$${formatCompact(stock.marketCap)}`
        },
        {
            label: "Open",
            value: `$${latest.open.toFixed(2)}`
        },
        {
            label: "Previous close",
            value: `$${previousClose.toFixed(2)}`
        },
        {
            label: "Day high",
            value: `$${latest.high.toFixed(2)}`
        },
        {
            label: "Day low",
            value: `$${latest.low.toFixed(2)}`
        },
        {
            label: "Volume",
            value: formatCompact(latest.volume)
        }
    ];

    return (
        <section className="
            bg-primary rounded-card
            border-2 border-border-accent
            shadow-card
        ">
            <h2 className="
                p-6 text-heading font-bold
                border-b-2 border-border-accent
            ">
                Key Statistics
            </h2>

<div className="grid grid-cols-2 md:grid-cols-3
                gap-4 md:gap-8 p-4 md:p-6">
                {statistics.map(stat => (
                    <StatisticItem
                        key={stat.label}
                        label={stat.label}
                        value={stat.value}
                    />
                ))}
            </div>
        </section>
    );
}