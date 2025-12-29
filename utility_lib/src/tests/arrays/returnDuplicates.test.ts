import { describe, it, expect } from 'vitest';
import { returnDuplicates } from '../../arrays/arrays.ts';

describe('returnDuplicates', () => {
	it('should return an empty array when given an empty array', () => {
		expect(returnDuplicates([])).toEqual([]);
	});

	it('should return duplicate numbers in an array', () => {
		expect(returnDuplicates([1, 2, 2, 3, 4, 4, 5])).toEqual([2, 4]);
	});

	it('should return duplicate strings in an array', () => {
		expect(returnDuplicates(['a', 'b', 'a', 'c', 'b'])).toEqual(['a', 'b']);
	});

	it('should return duplicate boolean values', () => {
		expect(returnDuplicates([true, false, true])).toEqual([true]);
	});

	it('should differentiate between numbers and strings', () => {
		expect(returnDuplicates([1, '1', 1, '1'])).toEqual(['1', 1]);
	});

	it('should return case-sensitive duplicates', () => {
		expect(returnDuplicates([1, '1', 'a', 'A'], true)).toEqual(['1']);
	});

	it('should return an empty array when case insensitivity', () => {
		expect(returnDuplicates([1, '1', 'a', 'A'], false)).toEqual(['1', 'A']);
	});
});
