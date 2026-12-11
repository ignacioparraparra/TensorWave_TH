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

import type { TooltipContentProps } from "recharts";

import type { ChartVariant, PricePoint } from "./types";

interface PriceChartProps {
    data: PricePoint[];
    variant?: ChartVariant;
}

const volumeFormatter = new Intl.NumberFormat("en-US");
const changeFormatter = new Intl.NumberFormat("en-US", {
    style: "percent",
    signDisplay: "exceptZero",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
});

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

                    {expanded ? (
                        <Tooltip
                            content={({ active, payload }: TooltipContentProps) => {
                                const point: PricePoint | undefined = payload[0]?.payload;

                                if (!active || !point) return null;

                                const { date, price, volume, changePercent } = point;

                                return (
                                    <div className="rounded-row border border-border-accent bg-secondary px-3 py-2 text-sm text-text-primary">
                                        <p className="text-text-secondary">{date}</p>
                                        <dl className="mt-1 grid grid-cols-[auto_auto] gap-x-3 gap-y-1">
                                            <dt>Price</dt>
                                            <dd className="text-right">${price.toFixed(2)}</dd>
                                            <dt>Volume</dt>
                                            <dd className="text-right">
                                                {volume !== undefined && Number.isFinite(volume)
                                                    ? volumeFormatter.format(volume)
                                                    : "N/A"}
                                            </dd>
                                            <dt>Daily change</dt>
                                            <dd className="text-right">
                                                {changePercent != null && Number.isFinite(changePercent)
                                                    ? changeFormatter.format(changePercent / 100)
                                                    : "N/A"}
                                            </dd>
                                        </dl>
                                    </div>
                                );
                            }}
                        />
                    ) : (
                        <Tooltip
                            content={({ active, payload }: TooltipContentProps) => {
                                const point: PricePoint | undefined = payload[0]?.payload;

                                if (!active || !point) return null;

                                return (
                                    <div className="rounded-row border border-border-accent bg-secondary px-3 py-2 text-sm text-text-primary">
                                        <p className="text-text-secondary">{point.date}</p>
                                        <dl className="mt-1 grid grid-cols-[auto_auto] gap-x-3">
                                            <dt>Price</dt>
                                            <dd className="text-right">${point.price.toFixed(2)}</dd>
                                        </dl>
                                    </div>
                                );
                            }}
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
