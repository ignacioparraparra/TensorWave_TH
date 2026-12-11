interface ChartHeaderProps {
    ticker: string;
    price: number;
}

export default function ChartHeader({
    ticker,
    price
}: ChartHeaderProps) {
    return (
        <div className="flex flex-col items-center gap-2">
            <span className="text-display text-text-secondary">
                {ticker}
            </span>

            <span className="text-display font-bold text-text-primary">
                ${price.toFixed(2)}
            </span>
        </div>
    );
}