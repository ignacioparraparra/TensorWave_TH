import type { PricePoint } from "./types";
import type { Timeframe } from "./TimeframeSelector";

export function filterByTimeframe(
    data: PricePoint[],
    timeframe: Timeframe
): PricePoint[] {

    if (data.length === 0) return [];

    const latestDate = new Date(data[data.length - 1].date);
    const cutoff = new Date(latestDate);

    switch (timeframe) {
        case "W":
            cutoff.setUTCDate(cutoff.getUTCDate() - 7);
            break;

        case "M":
            cutoff.setUTCMonth(cutoff.getUTCMonth() - 1);
            break;

        case "3M":
            cutoff.setUTCMonth(cutoff.getUTCMonth() - 3);
            break;

        case "YTD":
            cutoff.setUTCMonth(0, 1);
            break;

        case "Y":
            cutoff.setUTCFullYear(cutoff.getUTCFullYear() - 1);
            break;
    }

    return data.filter(point => new Date(point.date) >= cutoff);
}