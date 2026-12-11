import "server-only";

export async function alphaFetch(
    params: Record<string, string>
) {
    const url = new URL(process.env.ALPHA_URL!);

    Object.entries(params).forEach(([key, value]) => {
        url.searchParams.set(key, value);
    });

    url.searchParams.set("apikey", process.env.ALPHA_KEY!);

    const response = await fetch(url.toString());

    if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
    }

    const data = await response.json();

    if (data["Error Message"] || data["Note"] || data["Information"]) {
        throw new Error(
            data["Error Message"] || data["Note"] || data["Information"]
        );
    }
    return data;
}