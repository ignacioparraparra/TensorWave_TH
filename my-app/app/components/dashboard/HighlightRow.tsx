import Link from "next/link";

interface HighlightRowProps {
    ticker: string;
    label: string;
    change: number;
}

export default function HighlightRow({
    ticker,
    label,
    change
}: HighlightRowProps) {

    const changeColor =
        change > 0 ? "text-positive" :
        change < 0 ? "text-negative" :
        "text-text-secondary";

    return (
        <Link
            href={`/stocks/${ticker}`}
            prefetch={false}
            className="flex items-center justify-between
                       w-full rounded-row px-3 py-2
                       hover:bg-hover transition-colors"
        >
            <div className="flex flex-col gap-1">
                <span className="text-heading font-bold tracking-wide">
                    {ticker}
                </span>

                <span className="text-[18px] text-text-secondary">
                    {label}
                </span>
            </div>

            <div className="flex items-center gap-4">
                <span className={`text-heading font-medium ${changeColor}`}>
                    {change > 0 ? "+" : ""}
                    {change.toFixed(1)}%
                </span>

                <span className="text-[29px] text-text-secondary">
                    ›
                </span>
            </div>
        </Link>
    );
}