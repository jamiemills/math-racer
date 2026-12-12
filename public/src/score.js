export function computeScore({ distance, coins, correct, jumps, drift }) {
  return Math.floor(distance / 10) + coins * 25 + correct * 100 + jumps * 40 + Math.floor(drift);
}
