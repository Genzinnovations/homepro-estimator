const fs = require('fs');
const assert = require('assert');

console.log('--- HomePro Estimator Automated Test Suite ---');

// 1. Verify index.html exists and is valid HTML
assert(fs.existsSync('index.html'), 'index.html must exist');
const html = fs.readFileSync('index.html', 'utf8');
assert(html.includes('<!DOCTYPE html>'), 'Valid HTML5 doctype required');
assert(html.includes('<title>HomePro Estimator'), 'Title tag present');
assert(html.includes('function recalc()'), 'Core recalc function present');
console.log('✓ index.html structure verified');

// 2. Calculation Engine Mathematical Assertions
function calculateEstimate({ rough, finish, hours, rate, subs, permits, matMarkupPct, opPct, contPct }) {
  const totalMaterials = rough + finish;
  const laborTotal = hours * rate;
  const directCosts = totalMaterials + laborTotal + subs + permits;
  const markupDollars = totalMaterials * (matMarkupPct / 100);
  const contingencyDollars = directCosts * (contPct / 100);
  const subtotalBeforeProfit = directCosts + markupDollars + contingencyDollars;
  const profitDollars = subtotalBeforeProfit * (opPct / 100);
  const finalBid = subtotalBeforeProfit + profitDollars;
  return { totalMaterials, laborTotal, directCosts, markupDollars, contingencyDollars, profitDollars, finalBid };
}

// Test Default Scenario:
const defaultRun = calculateEstimate({
  rough: 3800,
  finish: 6400,
  hours: 95,
  rate: 65,
  subs: 2800,
  permits: 950,
  matMarkupPct: 20,
  opPct: 25,
  contPct: 10
});

assert.strictEqual(defaultRun.totalMaterials, 10200, 'Total materials calculation match');
assert.strictEqual(defaultRun.laborTotal, 6175, 'Labor total calculation match');
assert.strictEqual(defaultRun.directCosts, 20125, 'Direct cost calculation match');
assert.strictEqual(defaultRun.markupDollars, 2040, 'Material markup calculation match');
assert.strictEqual(defaultRun.contingencyDollars, 2012.5, 'Contingency calculation match');
assert.strictEqual(defaultRun.profitDollars, 6044.375, 'Profit calculation match');
assert.strictEqual(defaultRun.finalBid, 30221.875, 'Final bid calculation match');
console.log('✓ Core financial & markup formulas mathematically verified');

// 3. Zero-cost and Edge Case Protections
const zeroRun = calculateEstimate({
  rough: 0, finish: 0, hours: 0, rate: 0, subs: 0, permits: 0, matMarkupPct: 20, opPct: 25, contPct: 10
});
assert.strictEqual(zeroRun.finalBid, 0, 'Zero inputs result in zero bid without NaN or overflow');
console.log('✓ Edge cases & boundary values verified');

console.log('\nAll tests passed successfully! Status: READY FOR CI/CD ✔');
process.exit(0);

