#!/usr/bin/env python3
"""
Zero-dependency HMAC-SHA256 Provably Fair Verifier (Python 3.8+)
Supports: Stack.bet (30-crate ladder), Stake Originals, Duel Originals, BC.Game Originals
Live browser version: https://stack.bet/tools/provably-fair-calculator
"""
import hashlib
import hmac
import json
import sys


def verify_round(
    server_seed: str,
    client_seed: str,
    nonce: int = 1,
    step: int = 1,
    cursor: int = 0,
    preset: str = "stackbet",
    expected_commit_hash: str = "",
) -> dict:
    commit_hash = hashlib.sha256(server_seed.encode("utf-8")).hexdigest()
    if preset == "stackbet":
        message = f"{client_seed}:{nonce}:{step}:bust"
    elif preset in ("stake", "duel"):
        message = f"{client_seed}:{nonce}:{cursor}"
    elif preset == "bcgame":
        message = f"{client_seed}:{nonce}"
    else:
        message = f"{client_seed}:{nonce}:{step}"

    digest = hmac.new(server_seed.encode("utf-8"), message.encode("utf-8"), hashlib.sha256).hexdigest()
    uniform_roll = int(digest[:8], 16) / 0x100000000
    raw = bytes.fromhex(digest[:8])
    float4 = raw[0] / 256 + raw[1] / 65536 + raw[2] / 16777216 + raw[3] / 4294967296
    dice_roll = int(float4 * 10001) / 100

    return {
        "preset": preset,
        "message": message,
        "commitHash": commit_hash,
        "commitMatch": (commit_hash.lower() == expected_commit_hash.strip().lower()) if expected_commit_hash else None,
        "hmacHex": digest,
        "uniformRoll": round(uniform_roll, 8),
        "diceRoll": dice_roll,
    }


if __name__ == "__main__":
    args = sys.argv[1:]
    preset = args[0] if len(args) > 0 else "stackbet"
    server = args[1] if len(args) > 1 else "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08"
    client = args[2] if len(args) > 2 else "stackbet-demo-player-seed"
    nonce = int(args[3]) if len(args) > 3 else 1
    step = int(args[4]) if len(args) > 4 else 1
    print(json.dumps(verify_round(server, client, nonce, step, preset=preset), indent=2))
