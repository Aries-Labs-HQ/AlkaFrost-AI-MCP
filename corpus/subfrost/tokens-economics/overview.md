---
title: Overview
source: subfrost
source_url: https://docs.subfrost.io/tokens-economics/overview
---

# Overview

> The assets that make up the SUBFROST economy and how they fit together.

# Tokens & Economics

The SUBFROST economy is built on a few native assets that reinforce each other. This page is the map; most assets have their own page or guide with the details.

## The assets

- **frBTC** is the base. It is your Bitcoin wrapped 1:1 into a programmable, on-chain form. Everything else is denominated against it. See [frBTC](../tokens/frBTC-overview), [Wrap & Unwrap BTC](../using-subfrost/wrap-unwrap-frbtc) and [frBTC Peg & Custody](../protocol/frbtc-peg-and-custody).
- **frUSD** is a US-dollar token on Bitcoin, reserved by USDC or USDT held on Ethereum, and trading against frBTC. See [frUSD](../tokens/frUSD-overview).
- **Synthetic assets** are coins from other chains, held in custody on their own chain and represented on Bitcoin as alkanes: [frSOL](../synthetic-assets/frsol) (paused), [frXRP](../synthetic-assets/frxrp) and [frADA](../synthetic-assets/frada) (live at the protocol level, not offered in the SUBFROST app yet), [frZEC](../synthetic-assets/frzec) (coming soon) and [frFB](../fractal/overview) (FB from Fractal Bitcoin, live). See [Synthetic Assets](../synthetic-assets/overview).
- **DIESEL** is the protocol's native emission, issued on-chain in step with real Bitcoin block production.
- **FIRE** is the Alkanes governance token. It rewards the people who provide liquidity to the SUBFROST (v2) DIESEL / frBTC pool, through staking and bonds. See [FIRE Vault](../vaults/fire).
- **dxBTC** (planned) is a yield-bearing form of Bitcoin.
- **FUEL** (planned) is the SUBFROST protocol governance token. See [FUEL](../tokens/FUEL-token).

The fr\* tokens (frBTC, frUSD and the synthetic assets) are listed in this section and in [Synthetic Assets](../synthetic-assets/overview) alike. Each has one page, and the token pages in both sections open with the same **At a glance** table: what it is, how to get it, how to redeem it, its status, its fees and its contract ids.

## How they fit together

The core of the economy is the **DIESEL / frBTC** liquidity pool:

- **frBTC** brings real Bitcoin into the system, backed 1:1.
- **DIESEL** is minted on-chain and pairs with frBTC in that pool, so the two trade against each other and give the protocol a native unit of account.
- **FIRE** points incentives at exactly that pool: providers of DIESEL / frBTC liquidity earn FIRE, which keeps the pool deep and the market liquid.

Because DIESEL's issuance is anchored to Bitcoin's own block production, the supply side of the economy is tied to Bitcoin rather than to arbitrary inflation.

## Live vs. planned

- **Live:** frBTC (wrap/unwrap, swaps), DIESEL (on-chain emission), FIRE (staking and bonds), frUSD (the Bitcoin-native stablecoin, trading against frBTC).
- **Planned:** dxBTC (yield vaults), FUEL (the SUBFROST protocol governance token).
- **Synthetic assets:** frFB is live; frXRP and frADA are live at the protocol level but not offered in the SUBFROST app yet; frSOL is paused, deposits and withdrawals stopped; frZEC is coming soon.

## Where to go next

- [Synthetic Assets](../synthetic-assets/overview): coins from other chains on Bitcoin, and how their custody works.
- [FIRE Vault](../vaults/fire): earn FIRE.
- [frBTC Peg & Custody](../protocol/frbtc-peg-and-custody): the mechanism underneath.
