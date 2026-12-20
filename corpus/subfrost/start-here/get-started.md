---
title: Get Started in 5 Minutes
source: subfrost
source_url: https://docs.subfrost.io/start-here/get-started
---

# Get Started in 5 Minutes

> Pick a wallet, add Bitcoin, and make your first swap on SUBFROST.

This guide takes you from zero to your first swap. You will pick how to access SUBFROST, set up a wallet, and swap some Bitcoin.

## Step 1: Open SUBFROST

The **web app** works everywhere, and there are two native clients out already:

- **Web app.** Works in any browser, and the quickest way to get started.
- **Android.** A direct install file. No app store account needed. Google Play listing coming soon.
- **Chrome browser extension.** On the Chrome Web Store.
- **iOS.** Coming soon (in App Store review).

For this guide we will use the web app. See [Wallets](../using-subfrost/wallets) for details on each option.

## Step 2: Set up a wallet

You have two paths. Either works.

### Create a new SUBFROST wallet (recommended for newcomers)

1. Open the Connect Wallet menu and choose **Create New Wallet**.
2. Set a strong password (at least 8 characters).
3. **Write down your 12-word recovery phrase** and store it somewhere safe and offline. This phrase is the only way to recover your funds.
4. Optionally, back up to Google Drive for convenience.

### Or connect a wallet you already have

SUBFROST connects to popular Bitcoin wallets, including **OKX, Unisat, and Xverse**. Open **Connect Wallet**, pick your provider, and approve the connection.

:::caution[Inscriptions are not protected: move them first]
The SUBFROST web app checks every coin before it uses it. Runes and alkanes are kept. A coin carrying an inscription (including BRC-20) counts as plain BTC: a transaction that spends it can lose the inscription. The app spends such a coin only when your other BTC does not cover the transaction, and asks you to approve it first, showing where each inscription goes. **To keep an inscription, move it to another wallet first.** See [Safety](../using-subfrost/safety).
:::

## Step 3: Add Bitcoin

You do not have to manually wrap your BTC. When you swap from BTC, the app atomically wraps your Bitcoin into frBTC and performs the swap in a single step. The wrapping is completely abstracted away.

If you just want frBTC directly, wrapping is a 1:1 conversion.

:::info[New BTC waits a few blocks before you can spend it]
BTC you just received can be spent only once it has enough confirmations and the wallet has checked it. Until then the wallet shows a line such as **"0.01 BTC waiting N more blocks"** under your BTC balance. See [Wallets](../using-subfrost/wallets#new-btc-waits-for-confirmations) for how many confirmations it needs.
:::

## Step 4: Make your first swap

1. **Select your tokens.** Choose what you are swapping **from** (You Send) and what you want to receive (You Receive).
2. **Enter an amount.** Type it in, or use the quick buttons: 25%, 50%, 75%, or Max of your balance.
3. **Review the details.** Before confirming you will see the exchange rate, the swap route, the minimum you will receive, the deadline (in blocks), your slippage tolerance, and the miner fee rate.
4. **Confirm and sign.** Tap Swap, then approve the transaction with your connected wallet.

:::tip[Start small]
If you are new to the platform, do a small swap first to get comfortable with the flow before moving larger amounts.
:::

:::info[Swapping back to BTC takes a few blocks]
When you swap into native BTC, the protocol waits **3 to 7 block confirmations** before sending it. That wait protects the Bitcoin reserve against a chain reorg. See [Wrap & Unwrap](../using-subfrost/wrap-unwrap-frbtc) for why.
:::

## Where to go next

- **[Key Concepts](./key-concepts):** understand frBTC, DIESEL, FIRE, and the rest.
- Explore pools, the FIRE vault, and more in the **[Using SUBFROST](../using-subfrost/wallets)** guides.
