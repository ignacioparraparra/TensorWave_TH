"use client";

import {
    LineChart,
    Line,
    ResponsiveContainer,
    YAxis
} from "recharts";

interface PricePoint {
    date: string;
    price: number;
}

interface PriceChartProps {
    data: PricePoint[];
}

export default function PriceChart({
    data
}: PriceChartProps) {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
                <YAxis
                    domain={["dataMin", "dataMax"]}
                    hide
                />

                <Line
                    type="linear"
                    dataKey="price"
                    stroke="var(--color-positive)"
                    strokeWidth={2}
                    dot={false}
                    isAnimationActive={false}
                />
            </LineChart>
        </ResponsiveContainer>
    );
}