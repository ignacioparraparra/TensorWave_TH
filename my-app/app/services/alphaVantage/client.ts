import Bottleneck from "bottleneck";

const limiter = new Bottleneck({
    minTime: 1000,
    maxConcurrent: 1
});

export async function alphaFetch(
    params: Record<string, string>
) {
    const apiKey = process.env.ALPHA_KEY;
    const baseUrl = process.env.ALPHA_URL;

    if (!apiKey || !baseUrl) {
        throw new Error("Missing Alpha Vantage configuration");
    }

    const url = new URL(baseUrl);

    for (const [key, value] of Object.entries(params)) {
        url.searchParams.set(key, value);
    }

    url.searchParams.set("apikey", apiKey);

    return limiter.schedule(async () => {

        console.log(
            "[ALPHA API REQUEST]",
            params.function,
            params.symbol
        );

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(
                `Alpha Vantage HTTP ${response.status}`
            );
        }

        const data = await response.json();

        if (
            data === null ||
            typeof data !== "object" ||
            Array.isArray(data)
        ) {
            throw new Error("Invalid Alpha Vantage response");
        }

        if (
            data["Error Message"] ||
            data["Note"] ||
            data["Information"]
        ) {
            throw new Error(
                data["Error Message"] ||
                data["Note"] ||
                data["Information"]
            );
        }

        return data;
    });
}