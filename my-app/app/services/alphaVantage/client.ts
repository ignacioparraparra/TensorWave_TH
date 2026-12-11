import "server-only";
import Bottleneck from "bottleneck";

/*
    Alphaventure limits 5 request per second, limiter will decrease flow during
    loading of homepage to not surpass API limit
*/
const limiter = new Bottleneck({
    minTime: 1000,
    maxConcurrent: 1
})

interface CacheEntry {
    data: any;
    expiresAt: number;
}

const cache = new Map<string, CacheEntry>();
const pending = new Map<string, Promise<any>>();

export async function alphaFetch(
    params: Record<string, string>,
    revalidate: number = 3600
) {
    const cacheKey = JSON.stringify(
        Object.entries(params).sort()
    );

    // Check the cache before entering the rate limiter
    const cached = cache.get(cacheKey);

    if (cached && cached.expiresAt > Date.now()) {
        console.log(`[CACHE HIT] ${params.symbol}`);
        return cached.data;
    }

    // Reuse an existing request if one is pending
    const existing = pending.get(cacheKey);

    if (existing) {
        return existing;
    }

    const request = limiter.schedule(async () => {
        console.log(`[CACHE MISS] ${params.symbol}`);

        const url = new URL(process.env.ALPHA_URL!);

        Object.entries(params).forEach(([key, value]) => {
            url.searchParams.set(key, value);
        });

        const apiKey = process.env.ALPHA_KEY;

        if (!apiKey) {
            throw new Error("Missing Alpha Vantage API key");
        }

        url.searchParams.set("apikey", apiKey);

        const response = await fetch(url.toString(), {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();

        if (data["Error Message"] || data["Note"] || data["Information"]) {
            throw new Error(
                data["Error Message"] ||
                data["Note"] ||
                data["Information"]
            );
        }

        // Only cache successful responses
        cache.set(cacheKey, {
            data,
            expiresAt: Date.now() + revalidate * 1000
        });

        return data;
    });

    pending.set(cacheKey, request);

    try {
        return await request;
    } finally {
        pending.delete(cacheKey);
    }
}