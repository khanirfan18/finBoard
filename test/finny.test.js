import assert from 'assert';
import { shouldShowFinny, isFinnyAuthorized } from '../src/lib/finnyGating.js';
import { buildFinnyContext } from '../src/lib/finnyContext.js';

// auth gating
assert.strictEqual(isFinnyAuthorized(null), false, 'unauthenticated when user is null');
assert.strictEqual(isFinnyAuthorized({ id: 'abc' }), true, 'authenticated when user object present');
assert.strictEqual(shouldShowFinny(null), false, 'hidden for guests');
assert.strictEqual(shouldShowFinny({ id: 'abc' }), true, 'visible for signed-in users');

// context builder
const ctx = buildFinnyContext({
  user: { email: 'sam@example.com' },
  currency: { code: 'INR', symbol: '₹' },
  transactions: [
    { Date: '01/04/2025', Description: 'Salary', Amount: 1000, category: 'Income' },
    { Date: '02/04/2025', Description: 'Swiggy', Amount: -250, category: 'Food' },
  ],
  budgets: [{ category: 'Food', amount: 300 }],
  goals: [{ name: 'Trip', target: 5000, saved_amount: 500, deadline: '2026-01-01' }],
});
assert.ok(ctx.includes('Total income: ₹1,000'), 'income total');
assert.ok(ctx.includes('Total expenses: ₹250'), 'expense total');
assert.ok(ctx.includes('Food: ₹300, spent ₹250'), 'budget status');
assert.ok(ctx.includes('Trip: ₹500/₹5,000'), 'goal progress');

console.log('All Finny tests passed');
