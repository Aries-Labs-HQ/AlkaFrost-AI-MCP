---
title: Pools & Liquidity
source: subfrost
source_url: https://docs.subfrost.io/using-subfrost/pools-liquidity
---

# Pools & Liquidity

> Provide liquidity to SUBFROST pools and earn a share of swap fees.

Every swap on SUBFROST trades against a **liquidity pool**: a shared reserve of two tokens that anyone can contribute to. When you provide liquidity to a pool, you deposit a pair of tokens and earn a share of the fees that the pool generates (from people swapping through it).

## How it works

- A pool holds two assets (for example DIESEL and frBTC). The price adjusts automatically as people trade, so you always have a counterparty.
- When you add liquidity, you receive an **LP position** representing your share of the pool.
- As swaps happen, they pay a fee that accrues to the pool, so your position grows over time.
- You can withdraw your liquidity (plus accrued fees) at any time by redeeming your LP position.

## The swap fee, and what you earn

What a swap pays depends on the **venue**, the AMM the pool runs on. The swap review in the app shows it on the **Venue** row: **SUBFROST (v2)** or **Oyl (v1)**. For each swap the app takes the venue with the deeper route (SUBFROST (v2) on a tie). A swap with BTC on one side uses SUBFROST (v2) only from UniSat, Xverse and SUBFROST wallets.

| Venue | Swap fee | Liquidity providers | Protocol | Season share |
| --- | --- | --- | --- | --- |
| SUBFROST (v2) | 1.5% | 0.5% | 0.5% | 0.5% |
| Oyl (v1), only where a pool is still listed | 1% | 0.8% | 0.2% | none |

On SUBFROST (v2) the fee is set per pool. 1.5% is the default, and the pool contract caps the three shares together at 5%. On 11 December 2026 every listed pool charged 1.5%. The [Market Data API](../api-reference/market-data#pair) shows a pool's fee as `feeBps` (`150` = 1.5%), read when the API first looked the pool up and not updated after; the fee each swap paid is in that swap's [event](../api-reference/market-data#events).

The liquidity providers' share stays in the pool, so it accrues to your position. The protocol and season shares are booked separately and do not accrue to your position. So on a SUBFROST (v2) pool, **as a liquidity provider you earn 0.5% of the volume that trades through your pool**, in proportion to your share of it.

:::note[Holding LP from a delisted Oyl pool?]
The Oyl (v1) DIESEL / frBTC pool is delisted: its liquidity moved to SUBFROST (v2). If you still hold its LP, open **Liquidity** and use **Migrate** to move it into the SUBFROST pool, or **Remove** it. See [FIRE Vault](../vaults/fire#old-oyl-lp-migrate-it).
:::

:::warning The BTCUSD pool charges differently

The frUSD/frBTC pool is a CryptoSwap pool, not a standard AMM pool, and the numbers above do not describe it.

Its fee is **dynamic between 0.2% and 0.8%**, depending on how unbalanced a trade leaves the pool: balanced trades pay the low end, unbalancing trades pay the high end.

:::

## Providing liquidity

1. Click **"Liquidity"** on the swap page to add positions to a pool.
2. On the **Add** tab, choose the pair you want to provide.
3. Deposit the two tokens in the pool's ratio. The app fills in the paired amount for you and shows the **Minimum Deposit**.
4. Confirm and sign. You now hold an LP position and start earning a share of that pool's swap fees.

## Removing liquidity

1. Click **"Liquidity"** on the swap page and switch to the **Remove** tab.
2. Choose the **LP position** you want to remove.
3. Set the **Amount to Remove**. The app shows the **Minimum Received** for each of the two tokens, quoted against current reserves.
4. Confirm and sign. Your share of the pool, plus the fees it accrued, returns to your wallet.

## Next steps

- [BTCUSD Pool](./btcusd-pool): the frUSD/frBTC pool the warning above is about.
- [FIRE Vault](../vaults/fire): stake your LP and earn FIRE, or buy FIRE through bonds.
- [Swap](./swap): the other side of the pool.
