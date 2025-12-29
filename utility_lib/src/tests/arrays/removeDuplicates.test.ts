import { describe, it, expect } from 'vitest';
import { removeDuplicates } from '../../arrays/arrays.ts';

describe('removeDuplicates function', () => {
	it('test with an empty array []', () => {
		const result = removeDuplicates([]);
		expect(result).toEqual([]);
	});

	it('Array with duplicates 2 and 4', () => {
		const result = removeDuplicates([1, 2, 2, 3, 4, 4, 5]);
		expect(result).toEqual([1, 2, 3, 4, 5]);
	});

	it('Array with duplicates a and b', () => {
		const result = removeDuplicates(['a', 'b', 'a', 'c', 'b']);
		expect(result).toEqual(['a', 'b', 'c']);
	});

	it('Array with duplicates a and A, with true case sensitive', () => {
		const result = removeDuplicates(['A', 'b', 'a', 'c', 'b'], true);
		expect(result).toEqual(['A', 'b', 'a', 'c']);
	});

	it('Array with duplicates a and A, with false case sensitive', () => {
		const result = removeDuplicates(['A', 'b', 'a', 'c', 'b'], false);
		expect(result).toEqual(['A', 'b', 'c']);
	});

	it('Array with duplicate true', () => {
		const result = removeDuplicates([true, false, true]);
		expect(result).toEqual([true, false]);
	});

	it('Array with duplicate 1 and "1" ', () => {
		const result = removeDuplicates([1, '1', 1, '1']);
		expect(result).toEqual([1]);
	});

	it('Array with 200 duplicates with value 10 ', () => {
		const testArray = Array(200).fill(10);
		const result = removeDuplicates(testArray);
		expect(result).toEqual([10]);
	});
});
