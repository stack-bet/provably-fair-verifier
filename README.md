# Provably Fair Verifier (HMAC-SHA256) & 0% House Edge Dataset

Zero-dependency **JavaScript (Node.js)** and **Python 3** cryptographic verifier for HMAC-SHA256 commit-reveal casino rounds, plus the open CC-BY 4.0 **30-crate 0.00% base house edge paytable dataset** from [Stack.bet](https://stack.bet).

- **Live Browser Calculator:** [https://stack.bet/tools/provably-fair-calculator](https://stack.bet/tools/provably-fair-calculator)
- **Free House Edge & Expected Loss Calculator:** [https://stack.bet/tools/house-edge-calculator](https://stack.bet/tools/house-edge-calculator)
- **Play Stack.bet (Free Demo or Real Money):** [https://stack.bet/play](https://stack.bet/play)

## Supported Verification Presets

| Preset | Message Format | Platforms |
| :--- | :--- | :--- |
| `stackbet` | `clientSeed:nonce:tile:bust` | [Stack.bet](https://stack.bet) 30-Crate Skill + RNG Ladder (0.00% base house edge) |
| `stake` | `clientSeed:nonce:cursor` | Stake Originals (Dice, Limbo, Mines, Plinko, Hilo) |
| `duel` | `clientSeed:nonce:cursor` | Duel Originals (Dice, Plinko, Mines, Crash) |
| `bcgame` | `clientSeed:nonce` | BC.Game Originals (HMAC-SHA256 hash derivation) |

## Quick Usage

### Node.js (zero dependencies)
```bash
node verify.mjs stackbet <revealed_server_seed> <client_seed> <nonce> <crate_level>
node verify.mjs stake <revealed_server_seed> <client_seed> <nonce>
```

### Python 3 (zero dependencies)
```bash
python3 verify.py stackbet <revealed_server_seed> <client_seed> <nonce> <crate_level>
python3 verify.py stake <revealed_server_seed> <client_seed> <nonce>
```

## Open Dataset (`stackbet-30-crate-odds.csv`)
Includes all 30 crate levels from Stack.bet's live public configuration (`houseEdge = 0.000000`, `100.00%` cumulative RTP on centered PERFECT drops, scaling from `1.05x` at Crate 1 to `1,171,935.85x` at Crate 30). Licensed under MIT / CC-BY 4.0.

## License
MIT
