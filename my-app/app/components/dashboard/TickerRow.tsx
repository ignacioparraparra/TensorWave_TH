import Link from "next/link";

export default function TickerRow({
    ticker,
    price
}: {
    ticker: string;
    price: number;
}) {
    return (
        <Link
            href={`/stocks/${ticker}`}
            prefetch={false}
            className="flex w-full h-[44px] items-center justify-between rounded-lg px-3 hover:bg-[#262626]"
        >
            <span>{ticker}</span>
            <span>${price.toFixed(2)}</span>
        </Link>
    );
}