
// Solver to find the hidden fee
const buyPrice = 459;
const sellPrice = 462;
const lots = 7;
const shares = lots * 100;

const buyVal = buyPrice * shares;
const sellVal = sellPrice * shares;
const grossProfit = sellVal - buyVal;

const targetProfit = 1718;
const totalDeduction = grossProfit - targetProfit; // 2100 - 1718 = 382

console.log(`Buy Value: ${buyVal}`);
console.log(`Sell Value: ${sellVal}`);
console.log(`Gross Profit: ${grossProfit}`);
console.log(`Target Profit: ${targetProfit}`);
console.log(`Total Deduction needed: ${totalDeduction}`);

// Scenario 1: Buy Fee + Sell Fee = 382
// 321300 * B + 323400 * S = 382
// If B = S = X
// 644700 * X = 382 => X = 0.00059 (0.059%) - Very low

// Scenario 2: Buy Fee is 0 (Avg Price used), Sell Fee = 382
// 323400 * S = 382 => S = 0.00118 (0.118%)
// This looks like Tax (0.1%) + Exchange Fee (0.018%) ??
// Standard Exchange Levy is around 0.043% + Tax 0.1% = 0.143%?
// Or maybe Transaction Fee 0.018?

console.log(`\nScenario 1 (Equal Fee): ${(totalDeduction / (buyVal + sellVal)) * 100}%`);
console.log(`Scenario 2 (Sell Fee Only): ${(totalDeduction / sellVal) * 100}%`);

// Scenario 3: Standard Fees but user result 1718 is wrong?
// No, user says "Yang benar 1718".

// Conclusion: User likely inputs Average Price (Buy Fee = 0) AND has a Sell Fee of ~0.118%
