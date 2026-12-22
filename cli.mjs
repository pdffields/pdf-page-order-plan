#!/usr/bin/env node
import { fileURLToPath } from 'node:url';

export function interleaveDuplexPlan(frontPages, backPages = frontPages, reverseBacks = true) {
	if (!Number.isInteger(frontPages) || frontPages < 1 || frontPages > 2000) {
		throw new Error('frontPages must be an integer between 1 and 2000.');
	}
	if (!Number.isInteger(backPages) || backPages < 0 || backPages > 2000) {
		throw new Error('backPages must be an integer between 0 and 2000.');
	}
	const backs = Array.from({ length: backPages }, (_, i) => i + 1);
	if (reverseBacks) backs.reverse();
	const sequence = [];
	const maxLen = Math.max(frontPages, backPages);
	for (let i = 0; i < maxLen; i++) {
		if (i < frontPages) sequence.push({ source: 'front', page: i + 1 });
		if (i < backs.length) sequence.push({ source: 'back', page: backs[i] });
	}
	return { mode: 'interleave', reverseBacks, totalOutputPages: sequence.length, sequence };
}

export function reversePagePlan(totalPages) {
	if (!Number.isInteger(totalPages) || totalPages < 1 || totalPages > 2000) {
		throw new Error('totalPages must be an integer between 1 and 2000.');
	}
	const sequence = [];
	for (let p = totalPages; p >= 1; p--) sequence.push(p);
	return { mode: 'reverse', totalOutputPages: sequence.length, sequence };
}

export function parseCustomOrder(spec, totalPages) {
	if (!Number.isInteger(totalPages) || totalPages < 1) throw new Error('totalPages must be >= 1.');
	const tokens = String(spec || '').split(/[,\s;]+/).filter(Boolean);
	if (!tokens.length || tokens.length > 2000) throw new Error('Order spec must have 1..2000 tokens.');
	const sequence = [];
	for (const tok of tokens) {
		if (/^blank$/i.test(tok)) {
			sequence.push('blank');
		} else if (/^\d+$/.test(tok)) {
			const n = Number(tok);
			if (n < 1 || n > totalPages) throw new Error(`Page ${n} out of range 1..${totalPages}.`);
			sequence.push(n);
		} else {
			throw new Error(`Invalid order token "${tok}".`);
		}
	}
	return { mode: 'custom', totalOutputPages: sequence.length, sequence };
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
	const args = process.argv.slice(2);
	const asJson = args.includes('--json');
	const iIdx = args.indexOf('--interleave');
	const rIdx = args.indexOf('--reverse');
	const oIdx = args.indexOf('--order');
	const pIdx = args.indexOf('--pages');
	try {
		let res;
		if (iIdx !== -1) {
			const fronts = Number(args[iIdx + 1]);
			const revBacks = !args.includes('--no-reverse-backs');
			res = interleaveDuplexPlan(fronts, fronts, revBacks);
		} else if (rIdx !== -1) {
			res = reversePagePlan(Number(args[rIdx + 1]));
		} else if (oIdx !== -1 && pIdx !== -1) {
			res = parseCustomOrder(args[oIdx + 1], Number(args[pIdx + 1]));
		} else {
			console.error('Usage: node pdf-page-order-plan/cli.mjs (--interleave <N> [--no-reverse-backs] | --reverse <N> | --order "1,blank,2" --pages <N>) [--json]');
			process.exit(1);
		}
		if (asJson) console.log(JSON.stringify(res, null, 2));
		else console.log(`${res.mode} -> ${res.totalOutputPages} output pages:`, JSON.stringify(res.sequence));
	} catch (err) {
		console.error(`Error: ${err instanceof Error ? err.message : String(err)}`);
		process.exit(1);
	}
}
