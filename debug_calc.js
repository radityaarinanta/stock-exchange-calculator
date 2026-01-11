
// Mock of the fees object
let fees = { buy: 0.19, sell: 0.29 };

function fmt(v) {
    return "Rp " + Math.round(v).toLocaleString('id-ID');
}

console.log("=== DEBUGGING STOCK CALCULATOR ===\n");

// 1. REPLICATING PROFIT LOGIC
function testProfit(priceBuy, lots, priceSell) {
    console.log(`[PROFIT TEST] Buy: ${priceBuy}, Sell: ${priceSell}, Lots: ${lots}`);
    
    // Original Logic
    const netBeli = (priceBuy * lots * 100) * (1 + (fees.buy/100));
    const netJual = (priceSell * lots * 100) * (1 - (fees.sell/100));
    const profit = netJual - netBeli;
    const pct = (profit / netBeli) * 100;
    
    console.log(`  Net Buy (Cost): ${netBeli}`);
    console.log(`  Net Sell (Proceeds): ${netJual}`);
    console.log(`  Profit: ${profit}`);
    console.log(`  ROI (%): ${pct.toFixed(2)}%\n`);
}

testProfit(1000, 100, 1100); // Standard case

// 2. REPLICATING AVG LOGIC
function testAvg(entries) {
    console.log(`[AVG TEST] Entries: ${JSON.stringify(entries)}`);
    
    let totalV = 0, totalL = 0;
    entries.forEach(e => {
        totalV += (e.price * e.lot);
        totalL += e.lot;
    });
    
    const avgPrice = totalL > 0 ? totalV / totalL : 0;
    console.log(`  Avg Price (Raw): ${avgPrice}`);
    
    // Check "Break Even" Price (Net Avg)
    // To Break Even: NetSell = NetBuy
    // (P_sell * TotalL * 100) * (1 - sellFee) = Sum(P_buy * lot * 100 * (1 + buyFee))
    
    let totalCostParams = 0;
    entries.forEach(e => {
       totalCostParams += (e.price * e.lot * 100) * (1 + (fees.buy/100)); 
    });
    
    // P_sell = TotalCost / (TotalL * 100 * (1-sell_fee))
    const breakEvenPrice = totalCostParams / (totalL * 100 * (1 - (fees.sell/100)));
    console.log(`  Break Even Price (Need to sell at this to 0 profit): ${breakEvenPrice.toFixed(2)}\n`);
}

testAvg([{price: 1000, lot: 1}, {price: 800, lot: 1}]);

// 3. REPLICATING POSITION SIZING LOGIC
function testPosition(capital, riskPct, entry, stopLoss) {
    console.log(`[POSITION TEST] Cap: ${capital}, Risk%: ${riskPct}, Ent: ${entry}, SL: ${stopLoss}`);
    
    // Original Logic
    const rAmt = capital * (riskPct/100);
    const rPerShare = entry - stopLoss;
    const maxLots = Math.floor((rAmt / rPerShare) / 100);
    
    console.log(`  Max Lots (Current Logic): ${maxLots}`);
    console.log(`  Risk Amount (Target): ${rAmt}`);
    console.log(`  Estimated Loss (Current Logic, No Fees): ${(entry - stopLoss) * maxLots * 100}`);
    
    // REALITY CHECK WITH FEES
    // Loss = Cost - Proceeds
    // Cost = (Entry * Lots * 100) * (1 + buyFee)
    // Proceeds = (SL * Lots * 100) * (1 - sellFee)
    
    const realCost = (entry * maxLots * 100) * (1 + (fees.buy/100));
    const realProceeds = (stopLoss * maxLots * 100) * (1 - (fees.sell/100));
    const realLoss = realCost - realProceeds;
    
    console.log(`  REAL LOSS (With Fees): ${realLoss}`);
    console.log(`  Difference: ${realLoss - rAmt}`);
    console.log(`  Diff %: ${((realLoss - rAmt)/rAmt * 100).toFixed(2)}%\n`);
}

testPosition(10000000, 2, 5000, 4800); // 10M Cap, 2% Risk, Buy 5000, SL 4800
testPosition(10000000, 1, 1000, 990); // Tight SL scenario
