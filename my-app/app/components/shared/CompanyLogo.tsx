interface CompanyLogoProps {
    ticker: string;
    logoURL?: string;
    size?: number;
}

export default function CompanyLogo({
    ticker,
    logoURL,
    size = 56
}: CompanyLogoProps) {
    return (
        <img
            src={logoURL}
            alt={`${ticker} logo`}
            width={size}
            height={size}
            className="object-contain shrink-0 rounded-row"
        />
    );
}