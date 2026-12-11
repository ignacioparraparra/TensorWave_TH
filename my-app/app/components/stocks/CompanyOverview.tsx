import StatisticItem from "./StatisticItem";
import type { StockDetails } from "@/app/services/alphaVantage/types";

interface CompanyOverviewProps {
    stock: StockDetails;
}

export default function CompanyOverview({
    stock
}: CompanyOverviewProps) {
    return (
        <section className="
            bg-primary rounded-card
            border-2 border-border-accent
            shadow-card
        ">
            <h2 className="
                text-heading font-bold p-6
                border-b-2 border-border-accent
            ">
                About {stock.name}
            </h2>

            <div className="flex flex-col gap-6 p-6">

                <p className="text-text-secondary leading-relaxed">
                    {stock.description}
                </p>

                <hr className="border-border-accent" />

                <div className="grid grid-cols-2 gap-6">
                    <StatisticItem
                        label="Sector"
                        value={stock.sector}
                    />

                    <StatisticItem
                        label="Industry"
                        value={stock.industry}
                    />

                    <StatisticItem
                        label="Exchange"
                        value={stock.exchange}
                    />

                    <StatisticItem
                        label="Asset type"
                        value={stock.assetType}
                    />
                </div>

            </div>
        </section>
    );
}