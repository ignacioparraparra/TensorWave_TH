export type ChartVariant = "compact" | "expanded";

export interface PricePoint {
    date: string;
    price: number;
    volume?: number;
    changePercent?: number | null;
}
