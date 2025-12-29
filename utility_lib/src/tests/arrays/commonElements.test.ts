import { describe, it, expect } from 'vitest';
import { commonElements } from '../../arrays/arrays.ts';

describe('commonElements', () => {
	it('should return an empty array for empty input arrays', () => {
		expect(commonElements([], [])).toEqual([]);
	});

	it('should return common elements between two arrays with numbers', () => {
		expect(commonElements([1, 2, 2, 8, 4, 10, 5], [1, 2, 2, 3, 4, 4, 5])).toEqual([1, 2, 4, 5]);
	});

	it('should return common elements between two arrays with strings', () => {
		expect(commonElements(['a', 'z', 'a', 'c', 'x'], ['a', 'b', 'a', 'c', 'b'])).toEqual(['a', 'c']);
	});

	it('should return common elements between two arrays with booleans', () => {
		expect(commonElements([true, true], [true, false, true])).toEqual([true]);
	});

	it('should return common elements between arrays with mixed numbers and strings', () => {
		expect(commonElements([1, '2', 1, '1'], [1, '10', 1, '1'])).toEqual([1]);
	});

	it('should return common elements with case-insensitive strings', () => {
		expect(commonElements(['A', 'b', 'C'], ['a', 'B', 'c'], false)).toEqual(['a', 'B', 'c']);
	});

	it('should return common elements with case-sensitive strings', () => {
		expect(commonElements(['A', 'b', 'C'], ['a', 'B', 'c'], true)).toEqual([]);
	});
});
