---
title: PERMAFROST
source: subfrost
source_url: https://docs.subfrost.io/vaults/permafrost/overview
---

# PERMAFROST

> The PERMAFROST BTC/USD vault, its farms, and the preseason that pays FUEL points.

PERMAFROST is the SUBFROST vault for the BTC/USD pool. You deposit BTC (or the pool's LP token), and you get **cBTCUSD**, your share of the vault. Half its value is BTC and half is dollars.

cBTCUSD earns two things just by being held: a cut of every trade in the [BTCUSD pool](../../using-subfrost/btcusd-pool), and a share of the vault's **pot**, which collects part of every withdrawal and pays it back to the people who stay. Put your cBTCUSD in a **farm** and it also earns **FUEL points**, which set your share of the FUEL that the preseason pays out.

You will find it in the app on the [Rewards](https://app.subfrost.io/rewards) page and under [Vaults](https://app.subfrost.io/vaults).

## Three steps

1. **Deposit BTC or LP.** On the vault's Deposit tab, pay with BTC, frBTC, the pool's LP token, or frBTC and frUSD as a pair. You receive cBTCUSD. See [The vault](./vault).
2. **Put it in a farm.** On the Farm tab, choose **New farm**. It is free, and from then on the farm earns points every block of the preseason. See [Farms](./farms).
3. **Keep it to the end.** Points accrue on their own. Only farms that are still open at the end keep their preseason points. See [Seasons](./seasons).

There is one optional step: **bond FIRE** to your farm for up to 1.5× points. See [Points and the FIRE boost](./points-and-boost).

## What you earn

| Reward | Who gets it | How it arrives |
| --- | --- | --- |
| Pool fees | Everyone holding cBTCUSD, farm or not | Added to the vault's LP, so each cBTCUSD is worth a little more LP over time |
| The pot | Everyone holding cBTCUSD, farm or not | 4% of every withdrawal goes into the pot, which pays out 1/365 of itself about once a day, into the vault |
| FUEL points | Farms only | Counted every block of the preseason, by the farm ledger |

Nothing needs claiming. Fees and pot payouts raise the value of cBTCUSD itself, and points live in the farm ledger until the preseason's FUEL is distributed.

## At a glance

| | |
| --- | --- |
| Vault | `4:365`, which also mints cBTCUSD |
| Underlying | BTC/USD pool LP, `4:1778` (frBTC and frUSD) |
| Lock | None. Withdraw any time |
| Exit tithe | 5% of the LP you withdraw: 4% to the pot, 1% to the protocol |
| Farms | Free to open, add to and redeem |
| Preseason | Block 973,200 to block 986,500 (13,300 blocks, about 92 days) |
| Boost | 1.0× to 1.5× points, for bonded FIRE (1.07 FIRE per cBTCUSD for the full boost) |
| FUEL | The preseason has its own allocation. Its size has not been announced |

:::warning[Read before you deposit]
Withdrawing costs 5%. Half the position is dollars, so you gain less than holding BTC alone when BTC rises, and LP can lose value against holding the two coins apart. FIRE you bond is spent for good. The [vault page](./vault#risks) lists the risks in full.
:::

## In this section

- [The vault](./vault): cBTCUSD, depositing, withdrawing, fees and the pot.
- [Farms](./farms): opening a farm, and what each farm action does.
- [Points and the FIRE boost](./points-and-boost): how points are counted, and how the multiplier works.
- [Seasons](./seasons): the preseason's dates and what happens when it ends.
- [FUEL rewards](./fuel-rewards): how points become FUEL.
- [FAQ](./faq)
