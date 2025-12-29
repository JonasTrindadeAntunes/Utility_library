import { describe, it, expect } from 'vitest';
import { deepCompareKeysIntersection } from '../../objects/objects';

describe('deepCompareKeysIntersection', () => {
	it('should return the intersection of keys from two flat objects', () => {
		const obj1 = { name: 'Jonas', age: 30 };
		const obj2 = { name: 'Jonas', city: 'Povoa' };

		const result = deepCompareKeysIntersection(obj1, obj2);
		expect(result).toEqual(new Set(['name']));
	});

	it('should return the intersection of keys from two nested objects', () => {
		const obj1 = {
			person: { name: 'Jonas', address: { city: 'Povoa de varzim', road: 'Penalves' } },
			IBAN: 22334455,
			pw: 'test1',
		};
		const obj2 = {
			person: { name: 'Jonas', address: { city: 'Povoa de varzim' } },
			data: { IBAN: 22334455, pw: 'test1' },
			name: 'Jonas',
		};

		const result = deepCompareKeysIntersection(obj1, obj2);
		expect(result).toEqual(new Set(['person', 'name', 'address', 'city', 'IBAN', 'pw']));
	});

	it('should return the intersection with duplicates allowed', () => {
		const obj1 = {
			person: { name: 'Jonas', address: { city: 'Povoa de varzim' }, city: 'Povoa de varzim' },
			IBAN: 22334455,
			pw: 'test1',
		};
		const obj2 = {
			person: { name: 'Jonas', address: { city: 'Povoa de varzim' } },
			data: { IBAN: 22334455, pw: 'test1' },
			name: 'Jonas',
		};

		const result = deepCompareKeysIntersection(obj1, obj2, true);
		expect(result).toEqual([
			'person',
			'name',
			'address',
			'city',
			'city',
			'IBAN',
			'pw',
			'person',
			'name',
			'address',
			'city',
			'IBAN',
			'pw',
			'name',
		]);
	});

	it('should return an empty set for objects with no common keys', () => {
		const obj1 = { name: 'Jonas', age: 30 };
		const obj2 = { city: 'Povoa' };

		const result = deepCompareKeysIntersection(obj1, obj2);
		expect(result).toEqual(new Set());
	});

	it('should return an empty set for two empty objects', () => {
		const obj1 = {};
		const obj2 = {};

		const result = deepCompareKeysIntersection(obj1, obj2);
		expect(result).toEqual(new Set());
	});

	it('should handle intersection of keys in different nested levels', () => {
		const obj1 = {
			person: { name: 'Jonas', address: { city: 'Povoa de varzim', road: 'Penalves' } },
		};
		const obj2 = {
			person: { name: 'Jonas', address: { city: 'Povoa de varzim' } },
			data: { name: 'Jonas' },
		};

		const result = deepCompareKeysIntersection(obj1, obj2);
		expect(result).toEqual(new Set(['person', 'name', 'address', 'city']));
	});
});
