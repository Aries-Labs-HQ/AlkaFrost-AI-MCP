---
title: Market Data API
source: subfrost
source_url: https://docs.subfrost.io/api-reference/market-data
---

# Market Data API

> Public market data for the SUBFROST AMM. A CoinMarketCap DEX summary and the GeckoTerminal adapter endpoints, with no authentication.

The SUBFROST AMM publishes its market data on `app.subfrost.io`. These endpoints are public: no API key, no login, no cookie. Every endpoint answers `GET` with JSON.

The data covers the pools of the SUBFROST AMM factory `4:333052` only. Oyl AMM pools (factory `4:65522`) and the BTCUSD pool (`4:1778`) are not part of it.

| Endpoint | Standard | Returns |
| --- | --- | --- |
| `GET https://app.subfrost.io/api/cmc/v1/summary` | CoinMarketCap DEX summary | every listed pair: last price and 24 h volume |
| `GET https://app.subfrost.io/api/geckoterminal/latest-block` | GeckoTerminal DEX adapter | the newest block the adapter serves |
| `GET https://app.subfrost.io/api/geckoterminal/asset?id=` | GeckoTerminal DEX adapter | one token |
| `GET https://app.subfrost.io/api/geckoterminal/pair?id=` | GeckoTerminal DEX adapter | one pool, with its fee |
| `GET https://app.subfrost.io/api/geckoterminal/events?fromBlock=&toBlock=` | GeckoTerminal DEX adapter | swaps, joins and exits in a block range |

## Conventions

- **Ids** are alkane ids, `block:tx` in decimal: DIESEL is `2:0`, frBTC is `32:0`, the DIESEL/frBTC pool is `2:96884`. An `id` that is not in that form is answered `400`.
- **Amounts and prices** are decimal strings, already scaled by the token's decimals. Every token here has 8 decimals.
- **Served blocks.** The adapter serves blocks up to one below the indexer's tip, so a one-block reorg never changes a block it has served. `latest-block` returns that height.
- **Listed pools.** A pool is left out of every endpoint (and `pair` answers `404`) when it or one of its tokens is excluded or retired in the app, when a token is on the app's scam list, or when a token has no readable name and symbol.
- **Caching.** Every answer carries `Cache-Control: no-store`. The server keeps its own caches, described per endpoint below.
- **Errors** are JSON: `{"error": "<tag>"}`, sometimes with more fields. Every failure has a non-2xx status: no endpoint answers `200` with partial data. See [Errors](#errors).

## Errors

| Status | `error` | Meaning |
| --- | --- | --- |
| `400` | a message | a malformed `id`, or a bad or too large block range (see [events](#events)) |
| `404` | `not found` | not a token (`asset`), or not a listed SUBFROST AMM pool (`pair`) |
| `503`, `Retry-After: 5` | `warming` | the server is still computing blocks, or (summary) the cache service has no body yet; retry the same request |
| `503`, `Retry-After: 5` | `not-indexed` | the range is above what is indexed |
| `503`, `Retry-After: 5` | `stale` | summary only, see [Stale data](#coinmarketcap-summary) |
| `503`, `Retry-After: 5` | `NOT_AVAILABLE` | the answer was not ready in time: a lookup passed the server's 50 second deadline or found no free compute slot, or the indexer has not reached the block asked for. Retry |
| `502` | `GATEWAY`, `STALE_BACKEND` | the indexer backend failed, answered something malformed, or lags behind the chain |
| `500` | `UNEXPECTED_REVERT`, `UNCLEAN_TRACE`, `SELF_CHECK_FAILED`, `REORG_DURING_COMPUTE`, `INTERNAL` | the server could not verify the data for a block, or an internal error. These are logged for the team |
| `503`, no `Retry-After` | `not configured`, `cache not configured` | a fault in the deployment, not in the request |

A failure body carries only the tag; the details go to the server's log. The first `pair` call for a pool reads the chain to find the pool's creation, so it can take tens of seconds; later calls answer from the cache.

## CoinMarketCap summary

`GET https://app.subfrost.io/api/cmc/v1/summary`

No query parameters. One JSON object with one entry per listed pair, keyed `<base_id>_<quote_id>`. This is the shape of section C1 of CoinMarketCap's "Ideal API Endpoint Samples", plus `"type": "spot"`.

| Field | Meaning |
| --- | --- |
| `base_id`, `base_name`, `base_symbol` | the base token |
| `quote_id`, `quote_name`, `quote_symbol` | the quote token |
| `last_price` | the pool's **mid price** at the served block: quote reserve divided by base reserve. It is the price the pool quotes now, not the price of its last trade, so a pair with no trade still has one |
| `base_volume`, `quote_volume` | over the last 24 hours, the sum of the amounts in and out of every swap on the pool, per token |
| `type` | always `"spot"` |

**Base and quote.** The quote is the stronger of the pool's two tokens in this order: frUSD, frBTC, DIESEL, FIRE, then any other token. When neither token is in that list, the pool's own token order decides. A pair's key never changes.

**The 24 hour window** ends at the served block, included, and starts with the block after the last block whose time is 24 hours or more before the served block's time. It never covers more than 432 blocks. Volume counts only swaps in successful pool calls.

**Which pairs are listed.** Pools that pass the filter in [Conventions](#conventions), hold a positive reserve of both tokens, and whose token names and symbols are at most 64 characters and contain no emoji, control, format or private-use characters. A pool is never renamed to pass: it is left out.

**Refresh.** The body is rebuilt for each new block and cached per block. A cache service in front of this path answers from the last good body and fetches a new one in the background: when a new block arrives, when the body reaches the service's maximum age, and when it has no body. Its response headers say how old the body is:

| Header | Meaning |
| --- | --- |
| `age`, `last-modified`, `x-swr-fetched-at` | when the body was fetched (`x-swr-fetched-at` in Unix seconds) |
| `x-swr-polled-block` | the latest block when that fetch began; the body is for that block or a later one |
| `x-swr-cache` | `fresh`, or `stale` once the body has passed the service's maximum age |

**Stale data.** When the served block is more than 3 hours old by its block time, the app answers `503 {"error": "stale"}` with `Retry-After: 5` instead of a body. The cache service learns this at its next refresh and from then on answers `503 {"error": "stale"}` itself, until the app serves a body again; before that refresh it still serves its last good body. If the app does not answer at all, the cache keeps serving its last body until the body passes the service's own stale limit, counted from when it was fetched. The service's defaults are a maximum age of 15 minutes and a stale limit of 3 hours.

**Cold start.** When the cache service has no body yet, a request waits a few seconds for the first one, then gets `503 {"error": "warming"}` with `Retry-After`.

Example (fetched 2026-12-11 19:07 UTC, block 979,712; 3 of 28 pairs shown):

```json
{
  "2:0_32:0": {
    "base_id": "2:0",
    "base_name": "DIESEL",
    "base_symbol": "DIESEL",
    "quote_id": "32:0",
    "quote_name": "frBTC",
    "quote_symbol": "frBTC",
    "last_price": "0.00043353433644536998562928868375151145001020033657",
    "base_volume": "704.62249615",
    "quote_volume": "0.30446423",
    "type": "spot"
  },
  "2:77623_32:0": {
    "base_id": "2:77623",
    "base_name": "FIRE",
    "base_symbol": "FIRE",
    "quote_id": "32:0",
    "quote_name": "frBTC",
    "quote_symbol": "frBTC",
    "last_price": "0.00043184690609881696806684622499573860787845810964",
    "base_volume": "1052.14151945",
    "quote_volume": "0.45867815",
    "type": "spot"
  },
  "4:50051_32:0": {
    "base_id": "4:50051",
    "base_name": "frXRP",
    "base_symbol": "frXRP",
    "quote_id": "32:0",
    "quote_name": "frBTC",
    "quote_symbol": "frBTC",
    "last_price": "0.0015884993702683058990162647744463486171997925192",
    "base_volume": "0",
    "quote_volume": "0",
    "type": "spot"
  }
}
```

## GeckoTerminal adapter

These endpoints follow GeckoTerminal's DEX adapter standard. The `dexKey` of the SUBFROST AMM is `subfrost-amm`.

### latest-block

`GET https://app.subfrost.io/api/geckoterminal/latest-block`

The newest block the adapter serves (one below the indexer's tip) and its block time in Unix seconds. Cached for 5 seconds.

```json
{"block": {"blockNumber": 979712, "blockTimestamp": 1797013749}}
```

### asset

`GET https://app.subfrost.io/api/geckoterminal/asset?id=2:0`

| Field | Meaning |
| --- | --- |
| `id` | the token's alkane id |
| `name` | read from the token contract; when it cannot be read, the symbol, then the id |
| `symbol` | read from the token contract; when it cannot be read, the name, then the id |
| `decimals` | always `8` |
| `totalSupply` | read from the token contract; omitted when it cannot be read |
| `coinGeckoId` | the token's CoinGecko id, only when one is configured. None is configured today |

The answer is `404` only when the calls for the name, the symbol and the supply all revert, that is, when the id is not a token. An answer is cached for 10 minutes, a `404` for 60 seconds.

```json
{"asset": {"id": "2:0", "name": "DIESEL", "symbol": "DIESEL", "decimals": 8, "totalSupply": "736051.65862481"}}
```

### pair

`GET https://app.subfrost.io/api/geckoterminal/pair?id=2:96884`

| Field | Meaning |
| --- | --- |
| `id` | the pool's alkane id |
| `dexKey` | `subfrost-amm` |
| `asset0Id`, `asset1Id` | the pool's two tokens, in the pool's own order. `/events` amounts and reserves use this order. The summary may list the pair the other way round (see [Base and quote](#coinmarketcap-summary)) |
| `feeBps` | the pool's swap fee in basis points when the adapter first looked the pool up: the sum of its liquidity provider, protocol and season shares, read from the pool. `150` is 1.5% ([the swap fee](../using-subfrost/pools-liquidity#the-swap-fee-and-what-you-earn)). It is not updated after that lookup (see below); the fee each swap paid is in its [event](#events) |
| `createdAtBlockNumber`, `createdAtBlockTimestamp`, `createdAtTxnId`, `creator` | the block, time, transaction and address that created the pool; omitted when the creation cannot be found |

An id that is not a listed SUBFROST AMM pool answers `404`, so an Oyl pool such as `2:77087` is `404` here.

Once the pool is at least 6 blocks deep and its creation has been found, the body is cached with no expiry, so `feeBps` keeps the fee of that first lookup even if the pool's fee changes later. Whether the pool is listed is checked again on every call.

```json
{
  "pair": {
    "id": "2:96884",
    "dexKey": "subfrost-amm",
    "asset0Id": "2:0",
    "asset1Id": "32:0",
    "feeBps": 150,
    "createdAtBlockNumber": 967842,
    "createdAtBlockTimestamp": 1789914994,
    "createdAtTxnId": "e998faa2dacb62c3003259507bce1b95e2eb19dfd73a515328f395f1b911a68c",
    "creator": "bc1p0eyyqrkzaadectpjkqlj7zfjg92a9m5cf2kswm6u5q9ahvvpltgqhvlglj"
  }
}
```

### events

`GET https://app.subfrost.io/api/geckoterminal/events?fromBlock=979700&toBlock=979712`

Every swap, join and exit on a listed pool in the blocks from `fromBlock` to `toBlock`, both included, sorted by block, then transaction index, then event index.

**Limits.**

- `fromBlock` and `toBlock` must be non-negative integers with `fromBlock` at most `toBlock`, or the answer is `400`.
- One request covers at most **100 blocks**, counted from `fromBlock` or from block 967,842 (the first SUBFROST AMM pool), whichever is higher. A wider range answers `400 {"error": "range too large", "maxBlocks": 100}`.
- A range that ends before block 967,842 answers `{"events": []}`.
- A `toBlock` above `latest-block` answers `503 {"error": "not-indexed", "indexed": <height>}`.
- Blocks not yet computed are computed on request, a few per request, lowest first. Until the whole range is ready the answer is `503 {"error": "warming", "computed": <n>, "remaining": <n>}` with `Retry-After: 5`; retry the same range. Computed blocks are cached, so the second call is fast.

**Fields of every event.**

| Field | Meaning |
| --- | --- |
| `block` | `blockNumber` and `blockTimestamp` (Unix seconds) |
| `txnId`, `txnIndex`, `eventIndex` | the Bitcoin transaction, its index in the block, and the event's index in the transaction |
| `maker` | the address of the output that receives the result of the pool call |
| `pairId` | the pool |
| `eventType` | `swap`, `join` or `exit` |
| `reserves` | `asset0` and `asset1`: the pool's reserves after the event |

**Swap.** One of `asset0In` / `asset1In` and one of `asset0Out` / `asset1Out`. `priceNative` is the swap's price in `asset1` per `asset0`. `metadata.fees0In` or `metadata.fees1In` is the fee taken from the input: the input × the pool's fee at the time of the swap, rounded down to the token's smallest unit. The input amount includes the fee.

**Join and exit.** `amount0` and `amount1`: the tokens added to or taken from the pool. A donation to a pool is a `join` with `metadata: {"kind": "donate"}`.

Example (the first event of the answer above; 110 FIRE in, a fee of 1.65 FIRE, 1.5%):

```json
{
  "events": [
    {
      "block": {"blockNumber": 979700, "blockTimestamp": 1797006069},
      "txnId": "86731c1f7b285a3786f7068ad4ea02c4c9dde4fc607650bf3a9d26615978a3c7",
      "txnIndex": 1520,
      "eventIndex": 2,
      "maker": "bc1p2vmytez9gsx6ulug02set86hy2frx6gxp846r65mcq22mz45e9ksc7fcuf",
      "pairId": "2:97417",
      "reserves": {"asset0": "3730.46895159", "asset1": "1.55196735"},
      "eventType": "swap",
      "asset0In": "110",
      "asset1Out": "0.04644582",
      "priceNative": "0.00042223472727272727272727272727272727272727272727",
      "metadata": {"fees0In": "1.65"}
    }
  ]
}
```

The swap events reproduce the summary's volumes: summing a pool's swap amounts over the summary's 24 hour window gives its `base_volume` and `quote_volume`.

## Related

- [Pools & Liquidity](../using-subfrost/pools-liquidity): the swap fee and how it is split.
- [Pools & AMM REST endpoints](./rest/pools): pool details through the SUBFROST API.
- [Contracts](../protocol/signer-groups-and-contracts): the SUBFROST AMM factory `4:333052` and the DIESEL/frBTC pool `2:96884`.
