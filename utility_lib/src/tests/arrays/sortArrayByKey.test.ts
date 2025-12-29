import { describe, it, expect } from 'vitest';
import { sortArrayByKey } from '../../arrays/arrays.ts';

describe('sortArrayByKey', () => {
	const inputArray = [
		{ name: 'Jonas', age: 30 },
		{ name: 'Joao', age: 33 },
		{ name: 'Quim', age: 31 },
	];

	it('should sort objects by "age" in ascending order', () => {
		const arrx = [...inputArray];
		const result = sortArrayByKey(arrx, 'age');
		expect(result).toEqual([
			{ name: 'Jonas', age: 30 },
			{ name: 'Quim', age: 31 },
			{ name: 'Joao', age: 33 },
		]);
	});

	it('should sort objects by "age" in descending order when desc is true', () => {
		const arry = [...inputArray];
		const result = sortArrayByKey(arry, 'age', true);
		expect(result).toEqual([
			{ name: 'Joao', age: 33 },
			{ name: 'Quim', age: 31 },
			{ name: 'Jonas', age: 30 },
		]);
	});

	it('should return an empty array when input is empty', () => {
		const result = sortArrayByKey([], 'age');
		expect(result).toEqual([]);
	});
});
