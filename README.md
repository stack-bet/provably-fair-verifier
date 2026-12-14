# Stack.bet Open-Source Provably Fair Verifier & 2026 House-Edge Datasets

Zero-dependency **MIT-licensed** JavaScript (Node.js) and Python verifiers for HMAC-SHA256 commit-reveal rounds across **Stack.bet**, **Stake Originals**, **Duel Originals**, and **BC.Game Originals**, paired with open **CC-BY 4.0** crypto casino math datasets.

- **Interactive Browser Verifier:** https://stack.bet/tools/provably-fair-calculator
- **All 7 Free Casino Math Calculators:** https://stack.bet/tools
- **Provably Fair Technical Proof & 30-Crate Paytable:** https://stack.bet/provably-fair
- **2026 Crypto Casino Comparison Matrix:** https://stack.bet/vs

## Included Files

| File | Description | License |
|---|---|---|
| `verify.mjs` | Zero-dependency Node.js CLI for full 30-crate Stack.bet round verification | MIT |
| `verify.py` | Zero-dependency Python 3 CLI (bit-identical to `verify.mjs`) | MIT |
| `verify-multi-casino.mjs` | Universal HMAC-SHA256 CLI supporting `stackbet`, `stake`, `duel`, and `bcgame` presets | MIT |
| `stackbet-30-crate-odds.csv` | Live verified 30-crate multiplier, base bust, survival probability, and 100% PERFECT RTP table | CC-BY 4.0 |
| `casino-house-edge-benchmark-2026.csv` | Transparent 2026 house-edge & RTP benchmark across 15 crypto & traditional casino games | CC-BY 4.0 |

## Quick Start

### Verify a Stack.bet 30-Crate Round
```bash
node verify.mjs --server <revealed_server_seed> --client <client_seed> --nonce 1
python3 verify.py --server <revealed_server_seed> --client <client_seed> --nonce 1
```

### Verify Stake, Duel, or BC.Game Seeds
```bash
node verify-multi-casino.mjs --preset stake --server <seed> --client <seed> --nonce 1 --step 0
node verify-multi-casino.mjs --preset duel --server <seed> --client <seed> --nonce 1 --step 0
node verify-multi-casino.mjs --preset bcgame --server <seed> --client <seed> --nonce 1
```

## Formula Summary
1. **Commit Hash:** `SHA256(serverSeed)` (published before the round starts)
2. **Stack.bet Bust Roll:** `uint32_be(HMAC_SHA256(serverSeed, "${clientSeed}:${nonce}:${crateLevel}:bust")) / 2^32`
3. **0.00% Base House Edge Identity:** `(1 - baseBustChance) * stepGrowthMultiplier = 1.000000` at every crate from 1 (`1.05x`) to 30 (`1,171,935.85x`).
