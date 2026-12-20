---
title: FUEL Token
source: subfrost
source_url: https://docs.subfrost.io/tokens/FUEL-token
---

# FUEL Token

> :::note[FUEL is not a gas token]
> This page is about `FUEL`, the SUBFROST protocol governance token. It is unrelated to lowercase **fuel**, the compute budget an Alkanes contract call may spend. You never buy or spend `FUEL` to transact: fuel is free, and network fees are the ordinary Bitcoin miner fee, paid in native BTC. See [Alkanes](../protocol/alkanes).
> :::

FUEL is the SUBFROST protocol governance token, and also a utility token. It is designed to align the incentives of all participants in the network and to capture much of the value created by the SUBFROST protocol.

*FUEL tokenomics are not yet ready for public release, but the following information provides insight into its utility.*

## At a glance

| | |
|---|---|
| **What it is** | The SUBFROST protocol governance token, also a utility token. Not a gas token. |
| **How to get it** | Earn it in the [PERMAFROST](../vaults/permafrost/overview) preseason, block 973,200 to block 986,500. See [Earning FUEL](#earning-fuel-permafrost). |
| **How to redeem** | Not documented yet. |
| **Status** | Planned. Its tokenomics are not public yet. |
| **Fees** | Not documented yet. FUEL's value accrual comes from the frBTC wrap and unwrap fee: see [Value Accrual](#value-accrual). |
| **Contract ids** | Not documented yet. |

## Earning FUEL: PERMAFROST

The first FUEL reward program is the [PERMAFROST](../vaults/permafrost/overview) preseason, from block 973,200 to block 986,500. It goes to the people who build FUEL's key market, the BTC/USD pool: deposit into the PERMAFROST vault, put the cBTCUSD you receive in a farm, and the farm earns points every block. At the end of the preseason, your points over all farms' points set your share of its FUEL allocation.

The size of that allocation and the rate at which points convert into FUEL have not been announced. Preseason FUEL is expected to vest over 180 days from distribution, and over no longer than 1 year. See [FUEL rewards](../vaults/permafrost/fuel-rewards).

## Value Accrual

The `FUEL` token is designed to accrue value from the economic activity on the SUBFROST protocol. The primary source of value accrual is from the fees generated at every wrap and unwrap of **native BTC** and `frBTC`, with several other future revenue streams.

Currently, a small fee of 0.1% is charged for `wrap` and `unwrap` operations.

A portion of these fees are used to buy back `FUEL` tokens from the open market and then burn them, creating a deflationary pressure on the token supply.
