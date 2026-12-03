// Lineup combination engine. Works in the browser (window.LineupEngine) and in Node (module.exports).
(function (root) {
  const QUARTERS = 4;
  const ON_COURT = 5;
  const MIN_QUARTERS = 2;

  const popcount = (m) => ((m >> 0) & 1) + ((m >> 1) & 1) + ((m >> 2) & 1) + ((m >> 3) & 1);
  // Plays 3+ quarters in a row: Q1-Q3 (0b0111) or Q2-Q4 (0b1110)
  const threeInRow = (m) => (m & 0b0111) === 0b0111 || (m & 0b1110) === 0b1110;
  // Sits 2+ quarters in a row
  const benchedInRow = (m) => {
    const bench = ~m & 0b1111;
    return (bench & (bench >> 1)) !== 0;
  };
  const quartersOf = (m) => [0, 1, 2, 3].filter((q) => (m >> q) & 1).map((q) => q + 1);

  // All patterns (sets of quarters) with at least MIN_QUARTERS quarters, most quarters first.
  const PATTERNS = [];
  for (let m = 1; m < 16; m++) if (popcount(m) >= MIN_QUARTERS) PATTERNS.push(m);
  PATTERNS.sort((a, b) => popcount(b) - popcount(a) || quartersOf(a).join("").localeCompare(quartersOf(b).join("")));

  function combinations(n) {
    const total = QUARTERS * ON_COURT;
    if (n < ON_COURT || n * MIN_QUARTERS > total) return { n, combos: [], minThree: null, allowed: [] };
    const lo = Math.max(MIN_QUARTERS, Math.floor(total / n));
    const hi = Math.max(MIN_QUARTERS, Math.ceil(total / n));
    const pats = PATTERNS.filter((m) => popcount(m) >= lo && popcount(m) <= hi);

    const combos = [];
    const chosen = [];
    const perQ = [0, 0, 0, 0];
    (function rec(start) {
      if (chosen.length === n) {
        if (perQ.every((c) => c === ON_COURT)) combos.push(chosen.slice());
        return;
      }
      for (let i = start; i < pats.length; i++) {
        const m = pats[i];
        let ok = true;
        for (let q = 0; q < 4; q++) if ((m >> q) & 1 && perQ[q] >= ON_COURT) ok = false;
        if (!ok) continue;
        for (let q = 0; q < 4; q++) if ((m >> q) & 1) perQ[q]++;
        chosen.push(m);
        rec(i);
        chosen.pop();
        for (let q = 0; q < 4; q++) if ((m >> q) & 1) perQ[q]--;
      }
    })(0);

    const scored = combos.map((slots) => ({
      slots,
      threeInRow: slots.filter(threeInRow).length,
      benchedInRow: slots.filter(benchedInRow).length,
    }));
    scored.sort((a, b) => a.threeInRow - b.threeInRow || a.benchedInRow - b.benchedInRow);
    const minThree = scored.length ? scored[0].threeInRow : null;
    return { n, lo, hi, combos: scored, minThree };
  }

  const api = { QUARTERS, ON_COURT, MIN_QUARTERS, popcount, threeInRow, benchedInRow, quartersOf, combinations };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.LineupEngine = api;
})(this);
