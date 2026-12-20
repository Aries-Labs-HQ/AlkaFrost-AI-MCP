---
title: PERMAFROST FAQ
source: subfrost
source_url: https://docs.subfrost.io/vaults/permafrost/faq
---

# PERMAFROST FAQ

> Common questions about the PERMAFROST vault, farms, points and FUEL.

### Do I need a farm to earn anything?

No. cBTCUSD earns pool fees and pot payouts with or without a farm. You need a farm only for FUEL points.

### My farm is open but it is not on the leaderboard yet.

The farm ledger has to read the block your farm confirmed in and verify the farm before the app shows it, which can take a few blocks. Your points still count from the block the farm confirmed in. See [When it shows up](./farms#when-it-shows-up).

### Why did my points go down, or jump?

Points are shown in dollars of cBTCUSD at today's price, so every farm's figure moves when the price of cBTCUSD moves. Your share does not change with the price. A drop can also come from adding cBTCUSD to a bonded farm, which lowers its average FIRE ratio and so its multiplier. See [How the app shows points](./points-and-boost#how-the-app-shows-points).

### I bonded 1.07 FIRE per cBTCUSD. Why am I not at 1.5×?

The multiplier uses your bond's average over the blocks the farm has been in the preseason, not the bond you hold right now. If the farm was open before you bonded, those earlier blocks pull the average down. See [The ratio is an average over time](./points-and-boost#the-ratio-is-an-average-over-time). Bonding more won't fix it: the app refuses FIRE past 1.07 per cBTCUSD, and on chain it goes to the sink.

### Can I get my FIRE back?

No. Bonded FIRE goes to the protocol and stays there, even if you redeem the farm.

### Can I take my cBTCUSD out of a farm?

Yes, any block, for free: **Redeem** on the Farm tab. It removes that farm's preseason points.

### What does withdrawing cost?

Withdrawing from the vault costs 5% of the LP you take out: 4% to the pot for the holders who stay, 1% to the protocol. Redeeming a farm has no tithe, only the Bitcoin network fee; the tithe is paid when cBTCUSD leaves the vault.

### I withdrew and got LP, not BTC.

That is expected. The vault holds BTC/USD pool LP and pays it back as LP. Remove it on the Liquidity page to get frBTC and frUSD, then unwrap frBTC for native BTC.

### Can I move my farm to another wallet?

The farm is a token, so it can be sent, and whoever holds it owns the cBTCUSD, the bond and the points. Only send it to a wallet you control.

### How much FUEL will I get?

That has not been announced. Your share of the preseason's allocation is your points over all points, but neither the allocation nor the points-to-FUEL rate is public. See [FUEL rewards](./fuel-rewards).
