"use client";

export type Timeframe = "W" | "M" | "3M" | "YTD" | "Y";

const TIMEFRAMES: Timeframe[] = ["W", "M", "3M", "YTD", "Y"];

interface TimeframeSelectorProps {
    selected: Timeframe;
    onSelect: (timeframe: Timeframe) => void;
}

export default function TimeframeSelector({
    selected,
    onSelect
}: TimeframeSelectorProps) {
    return (
        <div className="grid grid-cols-5 gap-1 w-full shrink-0">
            {TIMEFRAMES.map(timeframe => (
                <button
                    key={timeframe}
                    onClick={() => onSelect(timeframe)}
                    aria-pressed={selected === timeframe}
                    className={`
                            min-w-0 px-1 py-2
                            text-sm md:text-body
                            rounded-row
                            font-medium
                            transition-colors
                            ${selected === timeframe
                            ? "bg-hover text-text-primary"
                            : "text-text-secondary hover:bg-hover"}
`}
                >
                    {timeframe}
                </button>
            ))}
        </div>
    );
}