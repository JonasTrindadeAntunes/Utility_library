import { describe, it, expect } from 'vitest';
import { arrayDifference } from '../../arrays/arrays.ts';

describe('arrayDifference', () => {
	it('should return an empty array for empty input arrays', () => {
		expect(arrayDifference([], [])).toEqual([]);
	});

	it('should return elements present in arrayX but not in arrayY', () => {
		expect(arrayDifference([1, 2, 2, 8, 4, 10, 5], [1, 2, 2, 3, 4, 4, 5])).toEqual([8, 10]);
	});

	it('should return elements present in arrayX but not in arrayY (strings)', () => {
		expect(arrayDifference(['a', 'z', 'a', 'c', 'x'], ['a', 'b', 'a', 'c', 'b'])).toEqual(['z', 'x']);
	});

	it('should return elements present in arrayX but not in arrayY (booleans)', () => {
		expect(arrayDifference([true, true], [false, false])).toEqual([true]);
	});

	it('should return elements present in arrayX but not in arrayY (mixed types)', () => {
		expect(arrayDifference([1, '2', 3, '1'], [1, '10', 1, '1'])).toEqual(['2', 3]);
	});

	it('should return an empty array when arrayX is empty', () => {
		expect(arrayDifference([], [1, '10', 1, '1'])).toEqual([]);
	});

	it('should return all elements of arrayX when arrayY is empty', () => {
		expect(arrayDifference([1, '2', 3, '1'], [])).toEqual([1, '2', 3, '1']);
	});

	it('should return elements present in arrayX but not in arrayY (case-sensitive)', () => {
		expect(arrayDifference(['a', 'A', 'z', 'X'], ['a', 'b', 'A', 'c'], true)).toEqual(['z', 'X']);
	});

	it('should return elements present in arrayX but not in arrayY (case-insensitive)', () => {
		expect(arrayDifference(['a', 'A', 'z', 'X'], ['a', 'b', 'A', 'c'], false)).toEqual(['z', 'X']);
	});
});
