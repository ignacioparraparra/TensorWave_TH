"use client";

import { useState } from "react";

import ChartHeader from "./ChartHeader";
import PriceChart from "./PriceChart";
import TimeframeSelector from "./TimeframeSelector";

import type { Timeframe } from "./TimeframeSelector";
import type { ChartVariant, PricePoint } from "./types";

import { filterByTimeframe } from "./utils";

interface MarketChartProps {
    ticker: string;
    price: number;
    data: PricePoint[];
    change?: number;
    changePercent?: number;
    variant?: ChartVariant;
}

export default function MarketChart({
    ticker,
    price,
    data,
    change,
    changePercent,
    variant = "compact"
}: MarketChartProps) {

    const [timeframe, setTimeframe] = useState<Timeframe>("M");

    const filteredData = filterByTimeframe(data, timeframe);

    return (
<section className={`
    flex flex-col justify-between gap-4
    w-full min-w-0 p-6
    bg-primary rounded-card
    border-2 border-border-accent
    shadow-card

    max-md:p-4
    max-md:h-auto

    ${variant === "expanded"
        ? "min-h-[480px] max-md:min-h-0"
        : "h-[var(--chart-height)] max-md:min-h-[336px]"}
`}>
            <ChartHeader
                ticker={ticker}
                price={price}
                change={change}
                changePercent={changePercent}
                variant={variant}
            />

            <PriceChart
                data={filteredData}
                variant={variant}
            />

            <TimeframeSelector
                selected={timeframe}
                onSelect={setTimeframe}
            />

        </section>
    );
}