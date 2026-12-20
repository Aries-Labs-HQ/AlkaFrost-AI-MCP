---
title: Mainnet Examples
source: subfrost
source_url: https://docs.subfrost.io/fractal/examples
---

# Mainnet Examples

> Real FB deposits on mainnet for every intent route (BTC, DIESEL, LP, USDT on BNB Chain with a gas drop, FIRE, frUSD) and the gas split, with every transaction linked.

# Mainnet examples

Each of these was a single FB deposit to a gateway address, made with
[`subfrost-cli fractal deposit`](./cli) on 10 October 2026. The depositor signed one Fractal
transaction; everything after it was done by the gateway service, the frFB signer group, the frBTC
signer and, for the stablecoin, the frUSD peg-out. Every amount can be checked on the explorers.

Fees for every routed deposit are the same: `K` = 2,000 sats on Fractal, the 0.30% + 1,000 mint
fee, and the 6 FB route fee (see [Minimums and fees](./intents#minimums-and-fees)). A 30 FB deposit
therefore routes 23.90997006 FB; with a 20% gas split, 4.78199401 FB of that is gas.

## FB → BTC

125 FB · route `btc` · no gas

| step | chain | transaction | what happened |
|---|---|---|---|
| deposit | Fractal | [`b02b2e0c…4b10`](https://mempool.fractalbitcoin.io/tx/b02b2e0cc9d3de5e97f884fb628f8b75a3d7c466616ccf4b5d44f00fef154b10) | 125 FB to the BTC-route gateway address |
| sweep | Fractal | [`04c38f45…b146`](https://mempool.fractalbitcoin.io/tx/04c38f45fdff0a3aa9cb0e4c77fe96bc06b201266b986d14c0c12a77457ab146) | into fb-vault `22:22` |
| mint + swap | Bitcoin | [`f4009f96…aa88`](https://explorer.subfrost.io/tx/f4009f9668539f04326efe5413eb5f625cb911e069383b250188240c54d9aa88) | frFB minted and swapped to frBTC on `2:102725` (block 970,791) |
| child: unwrap | Bitcoin | [`ca75650f…85a7`](https://explorer.subfrost.io/tx/ca75650f9ee912f4c7b55ebe112e4fac4f98238b19d9896b1812ccd0c0ad85a7) | frBTC unwrapped, paying the frBTC signer (block 970,791) |
| BTC payout | Bitcoin | [`861cb4fa…6ff9`](https://explorer.subfrost.io/tx/861cb4fad89507638dc4c366344364dac06b606402004a886860870949d76ff9) | **53,155 sats** to the recipient from the frBTC signer (block 970,801) |

The client quoted 53,276 frBTC for the 118.62497006 FB routed and wrote a minimum of 51,144 (400 bps margin).

## FB → DIESEL

25 FB · route `diesel` · no gas

| step | chain | transaction | what happened |
|---|---|---|---|
| deposit | Fractal | [`04d2250d…9c2b`](https://mempool.fractalbitcoin.io/tx/04d2250db6fa67e476aa31a081fb11c20a07e6ad581a10f8d95ae835e2049c2b) | 25 FB |
| sweep | Fractal | [`b33d4259…a214`](https://mempool.fractalbitcoin.io/tx/b33d425909ed2f8848a015b0f942bece6462e11344f61466449efefcf2d6a214) | into fb-vault |
| mint + swap | Bitcoin | [`cb3a68b4…f8ac`](https://explorer.subfrost.io/tx/cb3a68b44bd117295c0d6fa22a7d4d633ed913646292eeaf5d346c254d9af8ac) | frFB → frBTC (block 970,800) |
| child: OYL swap | Bitcoin | [`aa19e8da…1dfb`](https://explorer.subfrost.io/tx/aa19e8da146c0f57c94f4f4ff989cfc1a6cf06b0c7397a15e95b5cff56921dfb) | frBTC → DIESEL on `2:77087`, DIESEL at the recipient (block 970,800) |

Action `0103ad3df290a508`.

## FB → frFB/frBTC LP

25 FB · route `lp` · no gas

| step | chain | transaction | what happened |
|---|---|---|---|
| deposit | Fractal | [`3c687075…6e66`](https://mempool.fractalbitcoin.io/tx/3c687075fe62adc8a3d395ad13cecf2407873aa6bcd4cadb3565bbe83c2f6e66) | 25 FB |
| sweep | Fractal | [`40becb26…eb49`](https://mempool.fractalbitcoin.io/tx/40becb26a873c0b38c8410e9cef99b3c0bcb782d73f9794236c153bd2291eb49) | into fb-vault |
| mint + swap | Bitcoin | [`0576be6a…8825`](https://explorer.subfrost.io/tx/0576be6a66aa0eada452c98ce09d9a7ffd0dceb6c09940caf0adfa0de97c8825) | frFB minted, part swapped to frBTC (block 970,801) |
| child: add liquidity | Bitcoin | [`c2f094a0…8ce0`](https://explorer.subfrost.io/tx/c2f094a02b8dc74b5784814f9833e3715a64ce1f2808252d12f9b286c0f28ce0) | **1,971,726 LP** (`2:102725`) at the recipient (block 970,801) |

Action `010487dc1ef71edfcce0a903f71ee4de72`.

## FB → USDT on BNB Chain, with a 5% BNB gas drop

50 FB · route `stable`, chain 56, USDT (router route 6) · `--gas-drop-bps 500`, no payee signature

| step | chain | transaction | what happened |
|---|---|---|---|
| deposit | Fractal | [`5a042611…2f5c`](https://mempool.fractalbitcoin.io/tx/5a0426118cef98d731eb66241d83dd946fe5bc3041f04141f187717550de2f5c) | 50 FB |
| sweep | Fractal | [`16697ae5…180f`](https://mempool.fractalbitcoin.io/tx/16697ae58b8d15efd8c1b4f4fc780bf3b3977db42f06f9251338c456d30f180f) | into fb-vault |
| mint + swap | Bitcoin | [`8de65db3…f912`](https://explorer.subfrost.io/tx/8de65db394fca8e192b7402789cc90a606a3daff4f1ae31ae7bc689758b3f912) | frFB → frBTC (block 970,822) |
| child: BTCUSD | Bitcoin | [`888f837e…b4c5`](https://explorer.subfrost.io/tx/888f837e7f0817f49a17760468cd8b5b3c0b4046d239fa319165754c9f83b4c5) | frBTC → frUSD on `4:1778` (block 970,822) |
| child: burn | Bitcoin | [`1f486766…1a6a`](https://explorer.subfrost.io/tx/1f4867668ea8e0591ff237113c8a8bac98fad927c6adfe71f8aae1c6fbf11a6a) | frUSD burn-and-bridge, `4:1776` opcode 14 (block 970,822) |
| peg-out | Ethereum | [`0xb8eb265d…bdcb`](https://etherscan.io/tx/0xb8eb265dfaaf3c27dfd07ae0938fb8fc32a81a69a02a1c06d847b66ca0d4bdcb) | the router's `PegOutSent` to the gas-drop handler, which admits the registration |
| Across fill | BNB Chain | [`0x34aaf64a…ab42`](https://bscscan.com/tx/0x34aaf64ae8f71c14aec56a77ca9701fb330dde82c2603ef5001bab3191f0ab42) | USDT to the handler |
| gas drop | BNB Chain | [`0x4697fadc…bc61`](https://bscscan.com/tx/0x4697fadce37c3da5a34483a310140020b038c1c0e9d941039c599ec99bd5bc61) | **12.70679625 USDT + 0.000886673 BNB** delivered to the EVM recipient |

The EVM recipient signed nothing at any point.

## FB → FIRE, with 20% BTC gas (action v2)

30 FB · route `fire` · `--gas btc --gas-bps 2000`

| step | chain | transaction | what happened |
|---|---|---|---|
| deposit | Fractal | [`97a18f88…5711`](https://mempool.fractalbitcoin.io/tx/97a18f881f65863ef7a02dc1d21bc2ac2e05ce6942c50a509efacc7309c95711) | 30 FB |
| sweep | Fractal | [`f195d9b1…5558`](https://mempool.fractalbitcoin.io/tx/f195d9b125af3ec3ffbcd59c71683219bb383e37a26c38d014433d671b1b5558) | into fb-vault |
| mint + swap | Bitcoin | [`6fee7f09…90be`](https://explorer.subfrost.io/tx/6fee7f0939928d47851cc031b954892a370a661caa95a86e903c0a5a0cb390be) | frFB → frBTC (block 970,839) |
| child 1: FIRE | Bitcoin | [`acccfd26…9ad8`](https://explorer.subfrost.io/tx/acccfd260b20392c932bae27e04827070dd7f8811bd0f4412166b28747869ad8) | frBTC → FIRE on `2:97417`: **0.20697219 FIRE** at the recipient (block 970,839) |
| child 2: gas unwrap | Bitcoin | [`d7179735…99b9`](https://explorer.subfrost.io/tx/d7179735b5e9024cbe76aaf0f84a883a79b7247146dcb1eb8dd2ec7ae8ad99b9) | the gas share's frBTC unwrapped (block 970,839) |
| BTC gas payout | Bitcoin | [`39d902f1…06a0`](https://explorer.subfrost.io/tx/39d902f10f646f6106b154585f3f85e30794c9f5192bdbc8c3320c47f69c06a0) | **1,970 sats** to the recipient from the frBTC signer (block 970,845) |

Action `020502a23c968cb009c09a0cff0e`.

## FB → LP, with 20% DIESEL gas (action v2)

30 FB · route `lp` · `--gas diesel --gas-bps 2000`

| step | chain | transaction | what happened |
|---|---|---|---|
| deposit | Fractal | [`d275f98e…b36f`](https://mempool.fractalbitcoin.io/tx/d275f98e0d4ba3d8178e7df2dac9425ebd2c2fb5a9b1aea7363eb3b2c21ab36f) | 30 FB |
| sweep | Fractal | [`70c4ed7e…d26d`](https://mempool.fractalbitcoin.io/tx/70c4ed7e5b703f9a47caafa8a0d7e31ff8cd45e50f147dc8edbbb7cda8fcd26d) | into fb-vault |
| mint + swap | Bitcoin | [`67fbd929…fef7`](https://explorer.subfrost.io/tx/67fbd929e84057b6947fb31f6be11cf53b71baf9e7539a0c63035b49ad84fef7) | frFB minted, part swapped to frBTC (block 970,844) |
| child 1: add liquidity | Bitcoin | [`ca2856c1…df17`](https://explorer.subfrost.io/tx/ca2856c13e39582792d006d3e05c34ccf2728c5fb3e121e3ab18662d0ff3df17) | **1,962,977 LP** (`2:102725`) at the recipient |
| child 2: gas swap | Bitcoin | [`ef6d2dea…cbc0`](https://explorer.subfrost.io/tx/ef6d2dea79f42b8b80606004cdf1f7d1fee519471909e3170083f5a3df9ccbc0) | the gas share's frFB → frBTC |
| child 3: DIESEL | Bitcoin | [`0ab8433f…37b3`](https://explorer.subfrost.io/tx/0ab8433fffd2ece3036a9e9952e35851e6f028cf342d3dd050867df6275b37b3) | frBTC → DIESEL: **0.04436831 DIESEL** at the recipient. All four in block 970,844 |

Action `0204018cdc1e8e1e978facae038e1eede771c09a0cf40ecda18102`.

## FB → frUSD on Bitcoin, with 20% BTC gas (action v2)

30 FB · route `frusd` · `--gas btc --gas-bps 2000`

| step | chain | transaction | what happened |
|---|---|---|---|
| deposit | Fractal | [`9016601c…edad`](https://mempool.fractalbitcoin.io/tx/9016601cb28a367eca87145099ef0ed2e47bb0d0e017dc770d2ce4452512edad) | 30 FB |
| sweep | Fractal | [`dd9af289…f7ad`](https://mempool.fractalbitcoin.io/tx/dd9af289bb7d2d2ae1acf5881cf016ba32da56f0e8bf22c0dcc09ac533c2f7ad) | into fb-vault |
| mint + swap | Bitcoin | [`91f166d4…5a71`](https://explorer.subfrost.io/tx/91f166d4ee4bf093ed5d4521d87326352a25b06a64474e7aaf9aa3934e655a71) | frFB → frBTC (block 970,846) |
| child 1: BTCUSD | Bitcoin | [`a69ab674…245f`](https://explorer.subfrost.io/tx/a69ab674b7bd6573ce96930a6bcb72ed66f842074e6bf7afd868f3f5af31245f) | frBTC → frUSD on `4:1778`: **6.59604582 frUSD** (`4:1776`) at the recipient |
| child 2: gas unwrap | Bitcoin | [`59d73568…ea92`](https://explorer.subfrost.io/tx/59d7356802bb285137ebc54a03af184f6df4d5b9655dfc822fcec0139183ea92) | the gas share's frBTC unwrapped (block 970,846) |
| BTC gas payout | Bitcoin | [`268823a8…83d9`](https://explorer.subfrost.io/tx/268823a8581aa27f303c366adf23d5ae86a11ad8f90cf14bd2cccbe7a6b983d9) | **1,924 sats** to the recipient from the frBTC signer |

Action `020602b03be993f09b02c09a0ce30e`.
