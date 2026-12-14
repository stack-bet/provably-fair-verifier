#!/usr/bin/env node
/**
 * Multi-Casino Provably Fair HMAC-SHA256 Verifier (MIT License)
 * Supports Stack.bet, Stake Originals, Duel Originals, and BC.Game Originals.
 * Zero external dependencies — Node.js built-in crypto only.
 *
 * Usage:
 *   node verify-multi-casino.mjs --preset stackbet --server <seed> --client <seed> --nonce 1 --step 1
 *   node verify-multi-casino.mjs --preset stake --server <seed> --client <seed> --nonce 1 --step 0
 *   node verify-multi-casino.mjs --preset duel --server <seed> --client <seed> --nonce 1 --step 0
 *   node verify-multi-casino.mjs --preset bcgame --server <seed> --client <seed> --nonce 1
 */
import { createHash, createHmac } from "node:crypto";

const args = process.argv.slice(2);
const readArg = (flag, fallback = "") => {
  const i = args.indexOf(flag);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

const preset = readArg("--preset", "stackbet").toLowerCase();
const serverSeed = readArg("--server", "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08");
const clientSeed = readArg("--client", "stackbet-demo-player-seed");
const nonce = readArg("--nonce", "1");
const step = readArg("--step", preset === "stackbet" ? "1" : "0");

let message;
if (preset === "stackbet") {
  message = `${clientSeed}:${nonce}:${step}:bust`;
} else if (preset === "stake" || preset === "duel") {
  message = `${clientSeed}:${nonce}:${step}`;
} else if (preset === "bcgame") {
  message = `${clientSeed}:${nonce}`;
} else {
  console.error(`Unknown preset "${preset}". Use stackbet, stake, duel, or bcgame.`);
  process.exit(1);
}

const commitHash = createHash("sha256").update(serverSeed, "utf8").digest("hex");
const hmacHex = createHmac("sha256", serverSeed).update(message, "utf8").digest("hex");
const uniformRoll = Number.parseInt(hmacHex.slice(0, 8), 16) / 0x100000000;
const bytes = Buffer.from(hmacHex.slice(0, 8), "hex");
const fourByteFloat = bytes[0] / 256 + bytes[1] / 65536 + bytes[2] / 16777216 + bytes[3] / 4294967296;
const diceRoll100 = Math.floor(fourByteFloat * 10001) / 100;

console.log(JSON.stringify({
  preset,
  commitHashSha256: commitHash,
  hmacMessage: message,
  hmacSha256Hex: hmacHex,
  uniformRoll0to1: Number(uniformRoll.toFixed(12)),
  fourByteFloat: Number(fourByteFloat.toFixed(12)),
  diceRoll0to100: diceRoll100,
  browserVerifier: "https://stack.bet/tools/provably-fair-calculator",
}, null, 2));
