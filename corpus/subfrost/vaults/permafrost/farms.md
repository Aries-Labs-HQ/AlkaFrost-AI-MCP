---
title: Farms
source: subfrost
source_url: https://docs.subfrost.io/vaults/permafrost/farms
---

# Farms

> Put cBTCUSD in a farm to earn FUEL points, and what New farm, Add, Bond FIRE, Redeem, Split and Merge do.

cBTCUSD on its own earns pool fees and the pot. It earns **no points**. Points come from **farms**: you put cBTCUSD into a farm, and the farm ledger counts points for it every block of the preseason.

A farm is a single token in your wallet. It holds your cBTCUSD, any FIRE you bonded to it, and its points. Farms are free: opening, adding to and redeeming one cost only the Bitcoin network fee, and there is no exit tithe on a redeem.

:::warning[Your farm is one token]
Whoever holds the farm token owns the cBTCUSD in it, its bond and its points. Never send it to anyone you would not hand the whole position to.
:::

All farm actions live on the vault's **Farm** tab.

## New farm

Choose **New farm** and enter how much cBTCUSD to farm. The farm counts points from the block its transaction confirms in. A farm opened before the preseason starts counts from the preseason's first block, 973,200.

After it confirms, the farm ledger has to trace the new farm back to the farm template before the app treats it as yours. That usually takes a block or two. Until then the app shows the farm as not yet verified and offers only Redeem. If a farm appears in your wallet that you did not create, do not use it.

## Add to farm

**Add to farm** moves more cBTCUSD from your wallet into a farm you already have. The new cBTCUSD earns points from the block it lands in.

Adding cBTCUSD spreads the farm's bonded FIRE over more cBTCUSD, so it can lower the multiplier. The card shows the multiplier after the add before you sign. Bond more FIRE to keep it.

## Bond FIRE

**Bond FIRE** gives FIRE to your farm in exchange for a points multiplier of up to 1.5×. [Points and the FIRE boost](./points-and-boost) covers how the multiplier is worked out.

Bonding is not staking. The FIRE goes to the protocol and never comes back, even if you redeem the farm. FIRE is the Alkanes governance token; you can buy it with BTC on Swap, and the [FIRE vault](../fire) pays it to DIESEL/frBTC liquidity.

## Redeem {#redeem}

**Redeem** closes the farm and returns its cBTCUSD to your wallet. It is free and can be done any block.

- The cBTCUSD stays a vault share. It keeps earning pool fees and the pot.
- **The farm's preseason points are removed with it.** Only farms that are open at the end keep their points.
- Bonded FIRE stays spent.
- To turn the cBTCUSD into LP, withdraw it on the Withdraw tab; the 5% exit tithe applies there.

## Split and Merge

Most people never need these.

- **Split** moves part of a farm's cBTCUSD into a new farm. The bond and the points divide in the same proportion, so each part keeps the same multiplier.
- **Merge** folds a second farm of yours into the first. Their cBTCUSD, bonds and points add up.

Neither changes how many points the cBTCUSD has earned in total.

## When it shows up {#when-it-shows-up}

Points and the leaderboard come from the farm ledger, which replays every block from the chain. A farm earns from its first block, but the app shows it only once the ledger has read that block and verified the farm, so a new farm can take a few blocks to appear on the leaderboard. Nothing is lost while it waits: the points are counted from the block the farm confirmed in.
