---
title: Safety
source: subfrost
source_url: https://docs.subfrost.io/using-subfrost/safety
---

# Safety

> How the SUBFROST web app treats inscriptions, BRC-20, runes and alkanes, and how to keep an inscription.

SUBFROST works with Alkanes tokens on Bitcoin. If you also hold **inscriptions (Ordinals, including BRC-20)**, read this first.

## Inscriptions are not protected; runes and alkanes are kept

On Bitcoin, inscriptions, runes and alkanes live on a specific coin (a UTXO). The SUBFROST web app checks every coin of the wallet you use with it, whichever wallet that is, before it builds a transaction:

- **Runes and alkanes are kept.** The app never burns runes: it leaves a coin carrying runes alone, or, when it spends that coin's BTC, keeps the runes in your wallet, on your change. It does not spend a coin carrying alkanes as BTC or as a fee.
- **Inscriptions, including BRC-20, are not kept.** The app counts a coin that carries an inscription as plain BTC. A transaction that spends that coin can give the inscription to the miner as fee, or to the person you pay. One that stays on your change is still plain BTC to the app the next time. There is no recovery and no undo.

The app uses your coins without inscriptions first, and spends a coin with an inscription only when the others do not cover the transaction and its fee. Before you sign such a transaction it stops and shows **This transaction spends inscriptions as plain BTC**, with each inscription and where it goes: it stays on your change, it goes to the miner as fee, or, in a BTC send, it goes to the recipient. When the app cannot tell where an inscription goes, the panel says so, and some of those transactions cannot be approved: the panel then offers only **Close**. Nothing is signed until you approve it; **Cancel** sends nothing. Some transactions still cannot use a coin with an inscription, and a coin that carries an inscription together with runes or alkanes is never spent this way. If a transaction needs such a coin, the app stops before you sign and nothing is sent (for example: "This transaction can't use BTC on coins that hold inscriptions yet. Nothing was sent.").

The app's rule, which it shows when you connect a browser wallet or restore a wallet from its recovery phrase, and in Settings, is that inscriptions are spent as normal BTC.

> **To keep an inscription, move it to another wallet before you use this wallet with SUBFROST.** If the app asks you to approve spending an inscription you want to keep, press **Cancel**. Then, or if the app stops a transaction because of an inscribed coin, move the inscription out or send plain BTC to this wallet, and try again.

So keep two wallets:

- A **dedicated wallet** for SUBFROST: wrapping, swapping, staking.
- A **separate wallet** for your inscriptions and BRC-20.

This page describes the SUBFROST web app. Other wallets, SUBFROST's own extension and Android app included, follow their own rules; keeping inscriptions in a separate wallet is safe with all of them.

## Protect your recovery phrase

Your 12-word recovery phrase is the only way to restore a self-custodial wallet. Write it down and store it offline, somewhere safe. Never share it, and never type it into any site other than the wallet's own restore screen.

## Start small

When you are new to the platform, do a small transaction first to get comfortable with the flow before moving larger amounts.

## Next steps

- [Wallets](./wallets): set up your SUBFROST wallet.
