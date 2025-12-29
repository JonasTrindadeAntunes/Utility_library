import { describe, it, expect } from 'vitest';
import { groupArrayByKey } from '../../arrays/arrays.ts';

describe('groupArrayByKey', () => {
	const inputArray = [
		{ name: 'Jonas', age: 30, occupation: 'Developer' },
		{ name: 'Joao', age: 33, occupation: 'Designer' },
		{ name: 'Quim', age: 34, occupation: 'Developer' },
		{ name: 'Quim1', age: 37, occupation: 'Designer' },
		{ name: 'Quim2', age: 39, occupation: 'Designer' },
	];

	it('should group the array by occupation', () => {
		const result = groupArrayByKey(inputArray, 'occupation');
		expect(result).toEqual([
			[
				{ name: 'Jonas', age: 30, occupation: 'Developer' },
				{ name: 'Quim', age: 34, occupation: 'Developer' },
			],
			[
				{ name: 'Joao', age: 33, occupation: 'Designer' },
				{ name: 'Quim1', age: 37, occupation: 'Designer' },
				{ name: 'Quim2', age: 39, occupation: 'Designer' },
			],
		]);
	});

	it('should return an empty array when the input is empty', () => {
		const result = groupArrayByKey([], 'occupation');
		expect(result).toEqual([]);
	});
});
