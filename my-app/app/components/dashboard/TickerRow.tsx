import Link from "next/link";
import CompanyLogo from "../shared/CompanyLogo";

interface TickerRowProps {
    ticker: string;
    price: number;
}

export default function TickerRow({
    ticker,
    price
}: TickerRowProps) {
    return (
        <Link
            href={`/stocks/${ticker}`}
            prefetch={false}
            className="
                flex items-center justify-between
                h-11 w-full px-3
                rounded-row text-row
                text-text-primary
                hover:bg-hover transition-colors
            "
        >
            <div className="flex items-center gap-3">


                <span className="font-medium tracking-[0.7px]">
                    {ticker}
                </span>
            </div>

            <span className="tabular-nums">
                {Number.isFinite(price) ? `$${price.toFixed(2)}` : "N/A"}
            </span>
        </Link>
    );
}