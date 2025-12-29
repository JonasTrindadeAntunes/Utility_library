import { describe, it, expect } from 'vitest';
import { deepCompareKeysSymmetricDifference } from '../../objects/objects';

describe('deepCompareKeysSymmetricDifference', () => {
	it('should return the symmetric difference of keys from two flat objects', () => {
		const obj1 = { name: 'Jonas', age: 30 };
		const obj2 = { name: 'Jonas', city: 'Povoa' };

		const result = deepCompareKeysSymmetricDifference(obj1, obj2);
		expect(result).toEqual(new Set(['age', 'city']));
	});

	it('should return the symmetric difference of keys from two nested objects', () => {
		const obj1 = {
			person: { name: 'Jonas', address: { city: 'Povoa de varzim', road: 'Penalves' } },
			IBAN: 22334455,
			pw: 'test1',
		};
		const obj2 = {
			person: { name: 'Jonas', address: { city: 'Povoa de varzim' } },
			data: { IBAN: 22334455, pw: 'test1', email: 'bbb@gmail.com' },
			name: 'Jonas',
			email: 'aaa@gmail.com',
		};

		const result = deepCompareKeysSymmetricDifference(obj1, obj2);
		expect(result).toEqual(new Set(['road', 'data', 'email']));
	});

	it('should return the symmetric difference with duplicates allowed', () => {
		const obj1 = {
			person: { name: 'Jonas', address: { city: 'Povoa de varzim', road: 'Penalves' } },
			IBAN: 22334455,
			pw: 'test1',
		};
		const obj2 = {
			person: { name: 'Jonas', address: { city: 'Povoa de varzim' } },
			data: { IBAN: 22334455, pw: 'test1', email: 'bbb@gmail.com' },
			name: 'Jonas',
			email: 'aaa@gmail.com',
		};

		const result = deepCompareKeysSymmetricDifference(obj1, obj2, true);
		expect(result).toEqual(['road', 'data', 'email', 'email']);
	});

	it('should return an empty set for objects with no unique keys', () => {
		const obj1 = { name: 'Jonas', age: 30 };
		const obj2 = { name: 'Jonas', age: 30 };

		const result = deepCompareKeysSymmetricDifference(obj1, obj2);
		expect(result).toEqual(new Set());
	});

	it('should return an empty set for two empty objects', () => {
		const obj1 = {};
		const obj2 = {};

		const result = deepCompareKeysSymmetricDifference(obj1, obj2);
		expect(result).toEqual(new Set());
	});
});
