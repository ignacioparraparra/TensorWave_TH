import CompanyLogo from "../shared/CompanyLogo";

interface StockHeaderProps {
    ticker: string;
    name: string;
    exchange: string;
    logoURL?: string;
}

export default function StockHeader({
    ticker,
    name,
    exchange,
    logoURL
}: StockHeaderProps) {
    return (
        <div className="flex items-center gap-4 min-w-0">

            <CompanyLogo
                ticker={ticker}
                logoURL={logoURL}
                size={56}
            />

            <div className="flex flex-col gap-1 min-w-0">
                <span className="text-caption text-text-secondary">
                    {exchange}
                </span>

                <h1 className="w-fit text-2xl md:text-4xl font-bold text-metallic">
                    {name}
                </h1>
            </div>

        </div>
    );
}
