#!/usr/bin/env node
/**
 * Zero-dependency HMAC-SHA256 Provably Fair Verifier (Node 18+)
 * Supports: Stack.bet (30-crate ladder), Stake Originals, Duel Originals, BC.Game Originals
 * Live browser version: https://stack.bet/tools/provably-fair-calculator
 */
import { createHash, createHmac } from "node:crypto";

export function sha256Hex(value) {
  return createHash("sha256").update(String(value), "utf8").digest("hex");
}

export function hmacSha256Hex(serverSeed, message) {
  return createHmac("sha256", String(serverSeed)).update(String(message), "utf8").digest("hex");
}

export function verifyRound({
  preset = "stackbet",
  serverSeed,
  clientSeed,
  nonce = 1,
  step = 1,
  cursor = 0,
  expectedCommitHash = "",
}) {
  const commitHash = sha256Hex(serverSeed);
  let message;
  if (preset === "stackbet") {
    message = `${clientSeed}:${nonce}:${step}:bust`;
  } else if (preset === "stake" || preset === "duel") {
    message = `${clientSeed}:${nonce}:${cursor}`;
  } else if (preset === "bcgame") {
    message = `${clientSeed}:${nonce}`;
  } else {
    message = `${clientSeed}:${nonce}:${step}`;
  }

  const hmacHex = hmacSha256Hex(serverSeed, message);
  const top32 = Number.parseInt(hmacHex.slice(0, 8), 16);
  const uniformRoll = top32 / 0x100000000;
  // Standard 4-byte float used by Stake/Duel Originals (sum b_i / 256^(i+1))
  const bytes = Buffer.from(hmacHex.slice(0, 8), "hex");
  const float4 =
    bytes[0] / 256 +
    bytes[1] / 65536 +
    bytes[2] / 16777216 +
    bytes[3] / 4294967296;
  const diceRoll = Math.floor(float4 * 10001) / 100;

  return {
    preset,
    message,
    commitHash,
    commitMatch: expectedCommitHash
      ? commitHash.toLowerCase() === expectedCommitHash.trim().toLowerCase()
      : null,
    hmacHex,
    uniformRoll,
    diceRoll,
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [preset = "stackbet", serverSeed = "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08", clientSeed = "stackbet-demo-player-seed", nonce = "1", step = "1"] = process.argv.slice(2);
  console.log(JSON.stringify(verifyRound({ preset, serverSeed, clientSeed, nonce: Number(nonce), step: Number(step) }), null, 2));
}
