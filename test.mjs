import assert from 'node:assert/strict';
import { interleaveDuplexPlan, parseCustomOrder, reversePagePlan } from './cli.mjs';

const inter = interleaveDuplexPlan(3, 3, true);
assert.equal(inter.totalOutputPages, 6);
assert.deepEqual(
	inter.sequence.map((x) => `${x.source[0].toUpperCase()}${x.page}`),
	['F1', 'B3', 'F2', 'B2', 'F3', 'B1']
);

const rev = reversePagePlan(4);
assert.deepEqual(rev.sequence, [4, 3, 2, 1]);

const custom = parseCustomOrder('3, blank, 1, 2', 3);
assert.deepEqual(custom.sequence, [3, 'blank', 1, 2]);
assert.throws(() => parseCustomOrder('5', 3), /out of range/i);
console.log('ALL 3 TESTS PASSED: pdf-page-order-plan');
