"use client";

import { useState } from "react";

import ChartHeader from "./ChartHeader";
import PriceChart from "./PriceChart";
import TimeframeSelector from "./TimeframeSelector";

import type { Timeframe } from "./TimeframeSelector";
import type { PricePoint } from "./types";

import { filterByTimeframe } from "./utils";

interface MarketChartProps {
    ticker: string;
    price: number;
    data: PricePoint[];
}

export default function MarketChart({
    ticker,
    price,
    data
}: MarketChartProps) {

    const [timeframe, setTimeframe] = useState<Timeframe>("M");

    const filteredData = filterByTimeframe(data, timeframe);

    return (
        <section className="
            flex flex-col justify-between
            w-full h-[336px] p-6
            bg-primary rounded-card
            border-2 border-border-accent
            shadow-card
        ">
            <ChartHeader
                ticker={ticker}
                price={price}
            />

            <PriceChart data={filteredData} />

            <TimeframeSelector
                selected={timeframe}
                onSelect={setTimeframe}
            />
        </section>
    );
}