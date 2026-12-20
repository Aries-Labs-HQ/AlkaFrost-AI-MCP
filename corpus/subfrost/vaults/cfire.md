---
title: cFIRE Vault
source: subfrost
source_url: https://docs.subfrost.io/vaults/cfire
---

# cFIRE Vault

> Deposit FIRE itself for a cFIRE-POS position whose yield comes from the exit tithes of those who leave first.

The [FIRE Vault](./fire) is about earning FIRE by staking **LP**. The **cFIRE vault** is a different vault, and it takes **FIRE** itself.

Where does the yield come from? It comes from positions that exit the vault before you. Unlike the FIRE Vault, cFIRE does not have an intrinsic yield: the yield comes from the activity.

## How the pot works

Deposit FIRE and you receive a **cFIRE-POS** NFT position holding your claim. Exit and you leave an **8% tithe** in a pot. That pot does not go to the protocol: it drips back into existing holders of cFIRE-POS who have not exited yet, once every 144 blocks (a Bitcoin day), over roughly a year. This is where the yield comes from.

So the rate only moves in one direction, and it moves because somebody left. Staying longer than the people around you is the whole of the strategy.

## What you get, and what each piece does

Voting power is read **by address**, and FIRE sitting in a vault is not at your address. That is what the position is for: it holds the deposit, and a separate token carries the vote.

One FIRE deposit into the cFIRE vault produces two things:

```
Deposit(FIRE) -> cFIRE-POS-{n}            the position: holds the vault shares
              -> cFIRE-DELEGATE-{n}-{m}   the vote: transferable, carries the weight
```

The **position** holds the shares. It earns whatever the vault earns, and on its own it votes nothing. The **vote token** carries the position's weight and is an ordinary transferable token.

A single contract does both in one call, reading the position out of the mint, so the vote cannot be left behind.

## Your weight

Your weight is what your position is worth **in FIRE**, so a position and a plain FIRE balance of the same value weigh the same.

It is measured **before** the exit fee: a position that would pay out 90 FIRE weighs 100. And it rises on its own as the pot drips back into the rate, without you touching anything.

## Delegating is a transfer, made easy

There is no registry and no signature scheme behind delegation. The vote token is a **bearer** asset, and whoever holds it votes with it. So delegating is an ordinary send, but we have created a UI for it.

| Action | What happens on chain |
| --- | --- |
| **Keep it** | You hold the token and you vote |
| **Send it** | Whoever receives it votes with your weight |
| **Delegate to yourself** | The position mints a **new** vote token to you and cancels the old one in the same transaction |

Minting a replacement cancels the previous token **wherever it is**. Nothing is taken from the person holding it: their token stays in their wallet and reports zero from that moment.

:::warning[Sending cFIRE-POS is sending your FIRE away]
Whoever holds the position (**cFIRE-POS**) can exit it, so sending the position sends the deposit. Sending the vote token (**cFIRE-DELEGATE**) sends only the vote. **NEVER SEND THE cFIRE-POS NFT UNLESS YOU MEAN TO SEND YOUR FIRE AWAY.** The only NFT meant to travel is **cFIRE-DELEGATE**.
:::

## Leaving the cFIRE vault

Exiting the cFIRE vault burns your **cFIRE-POS** NFT in return for your allocated FIRE (deposit + drip), minus **10%**:

| Where it goes | Share |
| --- | --- |
| Stays in the pot, for everyone still in | 8% |
| FIRE is burned | 1% |
| To the protocol treasury | 1% |
| **Total** | **10%** |

The position is destroyed, not kept as a receipt, and any token voting for it stops counting.

## The contracts

| Piece | Alkane |
| --- | --- |
| Vault | `4:877` |
| Position factory | `4:876` |
| Deposit-and-mint contract | `4:878` |
| Treasury | `4:868` |

:::info[Governance does not read these tokens yet]
Minting a vote token now sets it up. It starts counting when the tally is changed to read them. Everything else on this page, including the yield and the exit, works today.
:::

## Risks

| Risk | What it means for you |
| --- | --- |
| **The cFIRE vault pays nothing on its own** | It holds a plain FIRE token and farms nothing. The only thing that raises the rate is somebody else leaving and paying the tithe |
| **The vote token is a bearer asset** | Send it to the wrong address and the vote is gone. Minting a replacement is the only recovery, and it costs a transaction |

## Tips

- **Do not confuse the two vaults.** The [FIRE vault](./fire) takes SUBFROST (v2) DIESEL / frBTC LP. The cFIRE vault takes FIRE itself, and its yield is entirely other people's exit tithes.
- **Send the vote token (cFIRE-DELEGATE), never the position (cFIRE-POS).** The position is the deposit.

## Next steps

- [FIRE Vault](./fire): earn FIRE by staking DIESEL / frBTC LP, or buy it through bonds.
- [Tokens & Economics](../start-here/key-concepts): where FIRE fits with frBTC and DIESEL.
