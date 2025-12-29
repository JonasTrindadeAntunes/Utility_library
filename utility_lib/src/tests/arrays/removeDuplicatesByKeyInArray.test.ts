import { describe, it, expect } from 'vitest';
import { removeDuplicatesByKeyInArray } from '../../arrays/arrays.ts';

describe('removeDuplicatesByKeyInArray', () => {
	it('should remove duplicates based on the provided key', () => {
		const arr = [
			{ name: 'Jonas', age: 29, occupation: 'Developer' },
			{ name: 'Jonas', age: 30, occupation: 'Designer' },
			{ name: 'Joao', age: 30, occupation: 'Designer' },
		];

		const result = removeDuplicatesByKeyInArray(arr, 'name');

		expect(result).toEqual([
			{ name: 'Jonas', age: 29, occupation: 'Developer' },
			{ name: 'Joao', age: 30, occupation: 'Designer' },
		]);
	});

	it('should return the same array if there are no duplicates', () => {
		const arr = [
			{ name: 'Jonas', age: 29, occupation: 'Developer' },
			{ name: 'Joao', age: 30, occupation: 'Designer' },
		];

		const result = removeDuplicatesByKeyInArray(arr, 'name');
		expect(result).toEqual(arr);
	});

	it('should handle objects with missing keys', () => {
		const arr = [
			{ name: 'Jonas', age: 29, occupation: 'Developer' },
			{ age: 30, occupation: 'Designer' },
			{ name: 'Joao', age: 30, occupation: 'Designer' },
		];

		const result = removeDuplicatesByKeyInArray(arr, 'name');

		expect(result).toEqual([
			{ name: 'Jonas', age: 29, occupation: 'Developer' },
			{ age: 30, occupation: 'Designer' },
			{ name: 'Joao', age: 30, occupation: 'Designer' },
		]);
	});
});
