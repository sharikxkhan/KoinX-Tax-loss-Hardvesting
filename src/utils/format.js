export const fmt = (n, dec = 2) => {
  if (Math.abs(n) < 0.0001 && n !== 0) return n.toExponential(2);
  return new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: dec,
    maximumFractionDigits: dec,
  }).format(n);
};

export const fmtINR = (n) => '₹' + fmt(n, 2);

export const fmtCoin = (n) => {
  if (Math.abs(n) < 1e-6) return n.toExponential(2);
  if (Math.abs(n) < 0.01) return n.toFixed(6);
  return fmt(n, 4);
};

export function computeAfterGains(baseGains, selectedHoldings) {
  let stcgProfits = baseGains.stcg.profits;
  let stcgLosses = baseGains.stcg.losses;
  let ltcgProfits = baseGains.ltcg.profits;
  let ltcgLosses = baseGains.ltcg.losses;

  selectedHoldings.forEach((h) => {
    if (h.stcg.gain > 0) stcgProfits += h.stcg.gain;
    else if (h.stcg.gain < 0) stcgLosses += Math.abs(h.stcg.gain);

    if (h.ltcg.gain > 0) ltcgProfits += h.ltcg.gain;
    else if (h.ltcg.gain < 0) ltcgLosses += Math.abs(h.ltcg.gain);
  });

  return {
    stcg: { profits: stcgProfits, losses: stcgLosses },
    ltcg: { profits: ltcgProfits, losses: ltcgLosses },
  };
}

export function getNetGains(gains) {
  const netSTCG = gains.stcg.profits - gains.stcg.losses;
  const netLTCG = gains.ltcg.profits - gains.ltcg.losses;
  return { netSTCG, netLTCG, total: netSTCG + netLTCG };
}

export function sortHoldings(holdings) {
  return [...holdings].sort((a, b) => {
    const aGain = a.stcg.gain + a.ltcg.gain;
    const bGain = b.stcg.gain + b.ltcg.gain;
    if (aGain < 0 && bGain >= 0) return -1;
    if (bGain < 0 && aGain >= 0) return 1;
    return Math.abs(bGain) - Math.abs(aGain);
  });
}
