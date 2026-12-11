# my-app architecture

The Next.js App Router serves a market dashboard at `/` and a stock detail page at `/stocks/[ticker]`. Server components load stock data and stream it behind React Suspense loading indicators. Both routes pass historical prices to the same client-side Recharts component, where timeframe changes filter the data already loaded in the browser.

```mermaid
flowchart LR
    dashboard["Market dashboard"] --> market["Cached market overview"]
    dashboard --> prices["Cached daily prices by ticker"]
    market --> prices
    detail["Stock detail page"] --> stock["Cached stock details by ticker"]
    stock --> prices
    stock --> overview["Cached company overview by ticker"]
    stock --> logo["Cached company logo by ticker"]
    prices --> client["Rate-limited API client"]
    overview --> client
    logo --> client
    client --> api["Alpha Vantage API"]
```

The dashboard renders featured ticker summaries while SPY chart history loads in a separate Suspense boundary. The detail page loads an aggregate of daily prices, company fundamentals, and the company logo. Both routes use the same per-ticker daily price cache when their ticker arguments match. Requests that reach Alpha Vantage go through Bottleneck, which allows one concurrent request and spaces request starts at least one second apart per app process. [Dashboard route](../app/page.tsx) · [Stock detail route](../app/stocks/%5Bticker%5D/page.tsx) · [API client](../app/services/alphaVantage/client.ts)

## Caching

Next.js Cache Components are enabled. The stock service uses `use cache: remote` on aggregate results and individual API-backed lookups. A cache hit for an aggregate can skip the underlying lookups. When an aggregate recomputes, the individual lookups can still reuse cached data. The repository configures no custom cache handler, so durable sharing across instances depends on the deployment providing one. [Next.js configuration](../next.config.ts) · [Stock service](../app/services/alphaVantage/stocks.ts)

| Cached result | Client stale window | Server revalidation | Server expiration | Cache tag |
| --- | --- | --- | --- | --- |
| Featured market overview | 1 minute | 1 day when complete, 5 minutes when partial | 7 days | — |
| Stock details | 1 hour | 1 day | 7 days | `stock-details-${ticker}` |
| Daily price series | 1 hour | 1 day | 7 days | `stock-prices-${ticker}` |
| Company overview | 1 hour | 7 days | 30 days | `company-overview-${ticker}` |
| Company logo | 1 day | 30 days | 90 days | `company-logo-${ticker}` |

During the stale window, the client router can reuse cached content without checking the server. After the revalidation interval, a request can trigger a background refresh while using the cached result. After expiration, the next request waits for a fresh result. These are request-driven intervals. The shorter revalidation interval for a partial market overview gives failed tickers an earlier chance to recover. An overview with no successful tickers follows the same five-minute refresh policy. [Stock service](../app/services/alphaVantage/stocks.ts)

After the dashboard renders, the browser waits two seconds and requests only the missing featured tickers. The retry route uses the per-ticker price cache and the same rate-limited API client. Recovered tickers appear in the list and highlights for that dashboard. The shared overview refreshes on its existing schedule. [Retry route](../app/api/market/retry/route.ts)
