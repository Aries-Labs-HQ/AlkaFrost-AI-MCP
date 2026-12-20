---
title: Pools & AMM REST Endpoints
source: subfrost
source_url: https://docs.subfrost.io/api-reference/rest/pools
---

# Pools & AMM REST Endpoints

> REST endpoints for querying and interacting with alkanes AMM liquidity pools.

Query and interact with alkanes AMM liquidity pools.

Every endpoint takes the AMM's factory id. Two AMMs are on chain:

- `4:333052`: the SUBFROST AMM, the factory of the SUBFROST (v2) pools (DIESEL/frBTC is `2:96884`). The examples below use it.
- `4:65522`: the Oyl AMM, the factory of the Oyl (v1) pools (its DIESEL/frBTC pool `2:77087` is delisted in the SUBFROST app).

For prices, 24 h volumes and per-swap events of the SUBFROST AMM without an API key, see the [Market Data API](../market-data).

## get-pools

List all liquidity pools for a factory.

**Endpoint:** `POST /get-pools`

**Parameters:**

- `factoryId` (object) - Factory ID with `block` and `tx` fields

Example request:

```bash
curl -X POST https://mainnet.subfrost.io/v4/api/get-pools \
  -H "Content-Type: application/json" \
  -d '{"factoryId": {"block": "4", "tx": "333052"}}'
```

---

## get-all-pools-details

Get detailed information for all pools.

**Endpoint:** `POST /get-all-pools-details`

**Parameters:**

- `factoryId` (object) - Factory ID with `block` and `tx` fields

Example request:

```bash
curl -X POST https://mainnet.subfrost.io/v4/api/get-all-pools-details \
  -H "Content-Type: application/json" \
  -d '{"factoryId": {"block": "4", "tx": "333052"}}'
```

---

## get-pool-details

Get detailed information about a specific pool.

**Endpoint:** `POST /get-pool-details`

**Parameters:**

- `factoryId` (object) - Factory ID with `block` and `tx` fields
- `poolId` (object) - Pool ID with `block` and `tx` fields

Example request:

```bash
curl -X POST https://mainnet.subfrost.io/v4/api/get-pool-details \
  -H "Content-Type: application/json" \
  -d '{"factoryId": {"block": "4", "tx": "333052"}, "poolId": {"block": "2", "tx": "96884"}}'
```

---

## get-all-token-pairs

Get all available token pairs.

**Endpoint:** `POST /get-all-token-pairs`

**Parameters:**

- `factoryId` (object) - Factory ID with `block` and `tx` fields

Example request:

```bash
curl -X POST https://mainnet.subfrost.io/v4/api/get-all-token-pairs \
  -H "Content-Type: application/json" \
  -d '{"factoryId": {"block": "4", "tx": "333052"}}'
```

---

## get-token-pairs

Get pairs containing a specific token.

**Endpoint:** `POST /get-token-pairs`

**Parameters:**

- `factoryId` (object) - Factory ID with `block` and `tx` fields
- `alkaneId` (object) - Token ID with `block` and `tx` fields

Example request:

```bash
curl -X POST https://mainnet.subfrost.io/v4/api/get-token-pairs \
  -H "Content-Type: application/json" \
  -d '{"factoryId": {"block": "4", "tx": "333052"}, "alkaneId": {"block": "2", "tx": "0"}}'
```

---

## address-positions

Get liquidity positions for an address.

**Endpoint:** `POST /address-positions`

**Parameters:**

- `factoryId` (object) - Factory ID with `block` and `tx` fields
- `address` (string) - Bitcoin address

Example request:

```bash
curl -X POST https://mainnet.subfrost.io/v4/api/address-positions \
  -H "Content-Type: application/json" \
  -d '{"factoryId": {"block": "4", "tx": "333052"}, "address": "bc1p..."}'
```

---

## get-alkane-swap-pair-details

Get swap pair details for a pair of alkane tokens.

**Endpoint:** `POST /get-alkane-swap-pair-details`

**Parameters:**

- `tokenAId` (object) - First token ID with `block` and `tx` fields
- `tokenBId` (object) - Second token ID with `block` and `tx` fields
- `factoryId` (object) - Factory ID with `block` and `tx` fields

Example request (DIESEL `2:0` and frBTC `32:0` on the SUBFROST AMM):

```bash
curl -X POST https://mainnet.subfrost.io/v4/api/get-alkane-swap-pair-details \
  -H "Content-Type: application/json" \
  -d '{"tokenAId": {"block": "2", "tx": "0"}, "tokenBId": {"block": "32", "tx": "0"}, "factoryId": {"block": "4", "tx": "333052"}}'
```

The list in `data` may be empty. On 11 December 2026 this request returned:

```json
{"statusCode": 200, "data": []}
```

---

## JavaScript Example

```javascript
class AMMClient {
  constructor(apiKey, network = 'mainnet') {
    this.baseUrl = `https://${network}.subfrost.io/v4/api`;
    this.apiKey = apiKey;
    this.factoryId = { block: "4", tx: "333052" };
  }

  async post(endpoint, body = {}) {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-subfrost-api-key': this.apiKey
      },
      body: JSON.stringify(body)
    });
    return (await response.json()).data;
  }

  async getAllPools() {
    return this.post('/get-all-pools-details', {
      factoryId: this.factoryId
    });
  }

  async getPoolDetails(poolBlock, poolTx) {
    return this.post('/get-pool-details', {
      factoryId: this.factoryId,
      poolId: { block: String(poolBlock), tx: String(poolTx) }
    });
  }

  async getPositions(address) {
    return this.post('/address-positions', {
      factoryId: this.factoryId,
      address
    });
  }
}

// Usage
const amm = new AMMClient('your-api-key');

const { pools } = await amm.getAllPools();
console.log(`Found ${pools.length} pools`);

const positions = await amm.getPositions('bc1p...');
console.log('LP positions:', positions);
```
