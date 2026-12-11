import type { ChartVariant } from "./types";

interface ChartHeaderProps {
    ticker: string;
    price: number;
    change?: number;
    changePercent?: number;
    variant?: ChartVariant;
}

export default function ChartHeader({
    ticker,
    price,
    change,
    changePercent,
    variant = "compact"
}: ChartHeaderProps) {

    const expanded = variant === "expanded";

    const changeColor =
        (change ?? 0) > 0 ? "text-positive" :
        (change ?? 0) < 0 ? "text-negative" :
        "text-text-secondary";

    return (
        <div className={`flex flex-col gap-2 ${
            expanded ? "items-start" : "items-center"
        }`}>

            <span className="text-display text-text-secondary">
                {ticker}
            </span>

            <span className={`w-fit font-bold text-metallic ${
                expanded ? "text-5xl" : "text-display"
            }`}>
                ${price.toFixed(2)}
            </span>

            {change !== undefined &&
             changePercent !== undefined && (
                <span className={`text-body ${changeColor}`}>
                    {change < 0 ? "-" : change > 0 ? "+" : ""}
                    ${Math.abs(change).toFixed(2)}
                    {" "}
                    ({changePercent > 0 ? "+" : ""}
                    {changePercent.toFixed(2)}%)
                </span>
            )}

        </div>
    );
}
