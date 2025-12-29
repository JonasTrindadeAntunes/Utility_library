import { describe, it, expect } from 'vitest';
import { countOccurrences } from '../../arrays/arrays.ts';

describe('countOccurrences', () => {
	it('should return an empty array for an empty input array', () => {
		expect(countOccurrences([])).toEqual([]);
	});

	it('should return count of occurrences for numeric elements', () => {
		expect(countOccurrences([1, 2, 2, 8, 4, 10, 5])).toEqual([
			['1', 1],
			['2', 2],
			['8', 1],
			['4', 1],
			['10', 1],
			['5', 1],
		]);
	});

	it('should return count of occurrences for string elements', () => {
		expect(countOccurrences(['a', 'z', 'a', 'c', 'x'])).toEqual([
			['a', 2],
			['z', 1],
			['c', 1],
			['x', 1],
		]);
	});

	it('should return count of occurrences for boolean elements', () => {
		expect(countOccurrences([true, true])).toEqual([['true', 2]]);
	});

	it('should return count of occurrences for mixed types of numbers and strings', () => {
		expect(countOccurrences([4, '5', 4, '5'])).toEqual([
			['4', 2],
			['5', 2],
		]);
	});

	it('should return count of occurrences for mixed types of numbers and strings', () => {
		expect(countOccurrences([1, 'banana', 1, 'cherry', 'banana', 1])).toEqual([
			['1', 3],
			['banana', 2],
			['cherry', 1],
		]);
	});

	it('should count occurrences with case-sensitive', () => {
		expect(countOccurrences(['a', 'A', 'a', 'A'], true)).toEqual([
			['a', 2],
			['A', 2],
		]);
	});

	it('should count occurrences with case-insensitive', () => {
		expect(countOccurrences(['apple', 'Apple', 'apple', 'apple', 'Apple'], false)).toEqual([['apple', 5]]);
	});
});
