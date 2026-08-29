function parseVal(val) {
  if (!val) return 0;
  let s = val
    .toString()
    .replace(/,/g, ".")
    .replace(/[^0-9.]/g, "");
  return parseFloat(s) || 0;
}

const fmt = (v) => "Rp " + Math.round(v).toLocaleString("id-ID");

const fmtDec = (v) =>
  v.toLocaleString("id-ID", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

function calculateProfit(buyPrice, lotCount, sellPrice, sellFee) {
  if (!buyPrice || !lotCount) return null;
  const modalGross = buyPrice * lotCount * 100;
  const marketValue = sellPrice * lotCount * 100;
  const floatingProfit = marketValue - modalGross;
  const floatingPct = modalGross > 0 ? (floatingProfit / modalGross) * 100 : 0;
  const feeJualAmount = marketValue * (sellFee / 100);
  const netProfit = marketValue - modalGross - feeJualAmount;

  return {
    modalGross,
    marketValue,
    floatingProfit,
    floatingPct,
    feeJualAmount,
    netProfit
  };
}

function calculateAverageDown(entries) {
  let tV = 0;
  let tL = 0;
  entries.forEach((item) => {
    tV += item.price * item.lot;
    tL += item.lot;
  });
  const avgPrice = tL > 0 ? tV / tL : 0;
  return {
    avgPrice,
    totalLot: tL,
    totalCapital: tV * 100
  };
}

function calculatePositionSizing(totalCapital, riskPct, entryPrice, stopLossPrice) {
  if (entryPrice <= stopLossPrice) {
    return {
      isValid: false,
      message: "SL harus di bawah Entry!"
    };
  }
  const riskAmount = totalCapital * (riskPct / 100);
  const maxLots = Math.floor(riskAmount / (entryPrice - stopLossPrice) / 100);
  return {
    isValid: true,
    riskAmount,
    maxLots
  };
}

function calculateDividend(price, dps, lot) {
  const totalDividend = dps * lot * 100;
  const dividendYield = price > 0 ? (dps / price) * 100 : 0;
  return {
    totalDividend,
    dividendYield
  };
}

function calculateCompounding(initialCapital, annualRatePct, years) {
  if (!initialCapital || !years) return null;
  const rate = annualRatePct / 100;
  let labels = ["0"];
  let data = [initialCapital];
  let cur = initialCapital;
  for (let i = 1; i <= years; i++) {
    cur *= 1 + rate;
    labels.push(i.toString());
    data.push(Math.round(cur));
  }
  return {
    finalAmount: cur,
    labels,
    data
  };
}
