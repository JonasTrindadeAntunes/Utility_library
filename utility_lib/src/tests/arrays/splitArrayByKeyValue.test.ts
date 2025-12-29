import { describe, it, expect } from 'vitest';
import { splitArrayByKeyValue } from '../../arrays/arrays.ts';

describe('splitArrayByKeyValue', () => {
	it('should split the array into matching and non-matching groups based on key and value', () => {
		const arr = [
			{ name: 'Joao', age: 30, occupation: 'Designer' },
			{ name: 'Jonas1', age: 29, occupation: 'Designer' },
			{ name: 'Jonas', age: 28, occupation: 'Developer' },
			{ name: 'Joao1', age: 30, occupation: 'Tester' },
			{ name: 'Joao2', age: 30, occupation: 'QA' },
		];

		const result = splitArrayByKeyValue(arr, 'age', 30);

		expect(result).toEqual([
			[
				{ name: 'Joao', age: 30, occupation: 'Designer' },
				{ name: 'Joao1', age: 30, occupation: 'Tester' },
				{ name: 'Joao2', age: 30, occupation: 'QA' },
			],
			[
				{ name: 'Jonas1', age: 29, occupation: 'Designer' },
				{ name: 'Jonas', age: 28, occupation: 'Developer' },
			],
		]);
	});
});
