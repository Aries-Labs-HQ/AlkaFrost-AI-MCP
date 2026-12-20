---
title: Points and the FIRE Boost
source: subfrost
source_url: https://docs.subfrost.io/vaults/permafrost/points-and-boost
---

# Points and the FIRE Boost

> How the farm ledger counts FUEL points, how the FIRE multiplier is worked out, and how to read the leaderboard.

Every block of the preseason, each open farm earns points for the cBTCUSD in it. At the end, a farm's share of the preseason's FUEL is its points divided by all farms' points.

## The rule

> **A farm's points are its cBTCUSD, times the blocks it stays in the preseason, times its multiplier.**

The farm ledger keeps two running totals for each farm, block by block, counting only blocks inside the preseason window:

- **cBTCUSD-blocks:** the farm's cBTCUSD, added up over every block it has been open.
- **FIRE-blocks:** the FIRE bonded to the farm, added up over the same blocks.

Its points are its cBTCUSD-blocks times its current multiplier. Blocks before the preseason or before the farm opened count for nothing, for cBTCUSD and FIRE alike, so opening or bonding before block 973,200 gives no head start; it just means you are counting from the first block.

## How the app shows points {#how-the-app-shows-points}

The ledger counts in cBTCUSD-blocks. The app turns that into a figure that is easier to read: it divides by 144 (blocks in a day) and multiplies by today's dollar value of one cBTCUSD. So roughly, **one point is one dollar of cBTCUSD farmed for one day**, at today's price, times the multiplier.

Two things follow from that:

- **Everyone's points move together with the price of cBTCUSD.** If cBTCUSD gains 2% in value, every farm's points read 2% higher. Nobody's share changes, because every farm is scaled by the same price.
- **"+N a block"** on the Rewards page is the points all farms add per block at today's price: the sum of each farm's cBTCUSD times its multiplier, in dollars, divided by 144.

Your **projected share** is your farm's points over the points of all farms open now. It is a projection, not a promise: it changes as others join, add, bond or leave, and the FUEL it converts into has not been announced.

## The FIRE boost

Bonding FIRE to a farm raises its multiplier from 1.0× up to 1.5×.

| FIRE per cBTCUSD (averaged) | Multiplier |
| --- | --- |
| 0 | 1.0× |
| 0.2675 | 1.125× |
| 0.535 | 1.25× |
| 0.8025 | 1.375× |
| 1.07 (the cap; FIRE past it is not counted) | 1.5× |

The line is straight between 0 and 1.07: multiplier = 1 + 0.5 × min(ratio ÷ 1.07, 1). The 1.07 FIRE per cBTCUSD figure is fixed for the whole preseason. At preseason prices it was about 5% of the farm's value; if FIRE's price rises, the full boost costs more in dollars.

### The ratio is an average over time {#the-ratio-is-an-average-over-time}

The ratio is not the FIRE bonded right now divided by the cBTCUSD right now. It is **FIRE-blocks divided by cBTCUSD-blocks**, the average over the blocks the farm has been in the preseason. And the multiplier it gives applies to all of the farm's cBTCUSD-blocks, past ones included.

That is why the app says to bond early. A bond made halfway through the preseason, on a farm that has been open since the start, counts for half.

**Example.** A farm opens at block 973,200 with 100 cBTCUSD and no FIRE. Thirty days in (block 977,520), it bonds 107 FIRE, which is 1.07 per cBTCUSD.

- At the end of the preseason (13,300 blocks), the FIRE has been there for 8,980 of them.
- Ratio = (107 × 8,980) ÷ (100 × 13,300) ≈ 0.722 FIRE per cBTCUSD.
- Multiplier ≈ 1 + 0.5 × (0.722 ÷ 1.07) ≈ **1.34×**, applied to all 13,300 blocks.

Had it bonded the same 107 FIRE at the start, it would have had 1.5× the whole way.

A farm can hold at most 1.07 FIRE per cBTCUSD. The app refuses a bigger bond, and FIRE past that size is forwarded to the sink and counts for nothing. A late bond therefore can't catch up: the average climbs toward 1.07 but stays below it for the blocks the farm spent unbonded. Bond early.

### Adding cBTCUSD dilutes the boost

New cBTCUSD in a farm adds cBTCUSD-blocks but no FIRE-blocks, so the farm's average ratio drifts down from that block on. The Farm tab shows the multiplier after an add, and how much more FIRE would keep it.

## The leaderboard

The leaderboard on the Rewards page ranks every open farm by points, with its multiplier and its projected share. Farms are listed by their farm token, and the owner column shows the wallet that holds it. Only farms the ledger has verified and that are still open are on it: a redeemed farm leaves the board with its points.

The leaderboard opens with the first block of the preseason, and fills in as the ledger reads blocks. A new farm can take a few blocks to appear ([why](./farms#when-it-shows-up)).

## Where the numbers come from

The farm ledger is an indexer that replays every block from the chain: each farm's cBTCUSD, bond, entry block and redemptions come from the transactions themselves. The app reads it, checks that the preseason window the ledger reports matches the one the app was built for, and labels the figures live only when it does.
