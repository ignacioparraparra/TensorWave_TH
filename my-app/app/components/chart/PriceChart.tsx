"use client";

import {
    LineChart,
    Line,
    ResponsiveContainer,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip
} from "recharts";

import type { ChartVariant, PricePoint } from "./types";

interface PriceChartProps {
    data: PricePoint[];
    variant?: ChartVariant;
}

export default function PriceChart({
    data,
    variant = "compact"
}: PriceChartProps) {

    const expanded = variant === "expanded";

    return (
        <div className={`
            w-full min-h-0 min-w-0
            ${expanded
                ? "h-[300px] max-md:h-[220px]"
                : "h-full h-[160px] max-md:h-[120px]"}
        `}>

            <ResponsiveContainer width="100%" height="100%">
                <LineChart
                    data={data}
                    margin={{ top: 10, bottom: 10, left: 5, right: 5 }}
                >
                    {expanded && (
                        <CartesianGrid
                            stroke="#262626"
                            strokeDasharray="4 4"
                            vertical={false}
                        />
                    )}

                    <XAxis
                        dataKey="date"
                        hide={!expanded}
                        tickFormatter={date => date.slice(5)}
                        tick={{ fill: "#adadad", fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                        minTickGap={40}
                    />

                    <YAxis
                        hide={!expanded}
                        domain={["dataMin", "dataMax"]}
                        orientation="right"
                        tick={{ fill: "#adadad", fontSize: 12 }}
                        tickFormatter={price => `$${price.toFixed(0)}`}
                        axisLine={false}
                        tickLine={false}
                    />

                    {expanded && (
                        <Tooltip
                            contentStyle={{
                                backgroundColor: "#171717",
                                border: "1px solid #616161",
                                borderRadius: "8px"
                            }}
                            labelStyle={{ color: "#adadad" }}
                            formatter={value => [
                                `$${Number(value).toFixed(2)}`,
                                "Price"
                            ]}
                        />
                    )}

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

        </div>
    );
}
