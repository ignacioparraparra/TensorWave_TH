import { getStockDetails } from "@/app/services/alphaVantage/stocks";

export const instant = false;

export default async function TestPage() {
    const data = await getStockDetails("AMD");

    console.log(data);

    return <pre>{JSON.stringify(data, null, 2)}</pre>;
}
