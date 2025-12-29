import { describe, it, expect } from 'vitest';
import { deepCompareKeysIsSupersetOf } from '../../objects/objects';

describe('deepCompareKeysIsSupersetOf', () => {
	it('should return true when all keys of obj2 are present in obj1 (flat objects)', () => {
		const obj1 = { name: 'Jonas', age: 30, city: 'Povoa' };
		const obj2 = { name: 'Jonas', city: 'Povoa' };

		const result = deepCompareKeysIsSupersetOf(obj1, obj2);
		expect(result).toBe(true);
	});

	it('should return false when obj1 does not contain all keys from obj2 (flat objects)', () => {
		const obj1 = { name: 'Jonas', age: 30 };
		const obj2 = { name: 'Jonas', city: 'Povoa' };

		const result = deepCompareKeysIsSupersetOf(obj1, obj2);
		expect(result).toBe(false);
	});

	it('should return true when all keys from obj2 are present in obj1 (nested objects)', () => {
		const obj1 = {
			person: { name: 'Jonas', address: { city: 'Povoa de varzim', road: 'Penalves' }, city: 'Povoa de varzim' },
			IBAN: 22334455,
			pw: 'test1',
		};
		const obj2 = {
			person: { name: 'Jonas', address: { city: 'Povoa de varzim' }, city: 'Povoa de varzim' },
			IBAN: 22334455,
			pw: 'test1',
		};

		const result = deepCompareKeysIsSupersetOf(obj1, obj2);
		expect(result).toBe(true);
	});

	it('should return false when obj1 does not contain all keys from obj2 (nested objects)', () => {
		const obj1 = {
			person: { name: 'Jonas', address: { city: 'Povoa de varzim' }, city: 'Povoa de varzim' },
			IBAN: 22334455,
		};
		const obj2 = {
			person: { name: 'Jonas', address: { city: 'Povoa de varzim' }, city: 'Povoa de varzim' },
			IBAN: 22334455,
			pw: 'test1',
		};

		const result = deepCompareKeysIsSupersetOf(obj1, obj2);
		expect(result).toBe(false);
	});

	it('should return true when all keys from obj2 are present in obj1, with duplicates allowed', () => {
		const obj1 = {
			person: { name: 'Jonas', address: { city: 'Povoa de varzim', road: 'Penalves' }, city: 'Povoa de varzim' },
			IBAN: 22334455,
			pw: 'test1',
		};
		const obj2 = {
			person: { name: 'Jonas', address: { city: 'Povoa de varzim' }, city: 'Povoa de varzim' },
			IBAN: 22334455,
			pw: 'test1',
			name: 'Jonas',
		};

		const result = deepCompareKeysIsSupersetOf(obj1, obj2, true);
		expect(result).toBe(true);
	});

	it('should return false when obj1 does not contain all keys from obj2, with duplicates allowed', () => {
		const obj1 = {
			person: { name: 'Jonas', address: { city: 'Povoa de varzim' }, city: 'Povoa de varzim' },
			IBAN: 22334455,
		};
		const obj2 = {
			person: { name: 'Jonas', address: { city: 'Povoa de varzim' }, city: 'Povoa de varzim' },
			IBAN: 22334455,
			pw: 'test1',
		};

		const result = deepCompareKeysIsSupersetOf(obj1, obj2, true);
		expect(result).toBe(false);
	});

	it('should return true when obj1 and obj2 are identical (flat objects)', () => {
		const obj1 = { name: 'Jonas', age: 30, city: 'Povoa' };
		const obj2 = { name: 'Jonas', age: 30, city: 'Povoa' };

		const result = deepCompareKeysIsSupersetOf(obj1, obj2);
		expect(result).toBe(true);
	});

	it('should return true when obj1 and obj2 are identical (nested objects)', () => {
		const obj1 = {
			person: { name: 'Jonas', address: { city: 'Povoa de varzim', road: 'Penalves' }, city: 'Povoa de varzim' },
			IBAN: 22334455,
			pw: 'test1',
		};
		const obj2 = {
			person: { name: 'Jonas', address: { city: 'Povoa de varzim', road: 'Penalves' }, city: 'Povoa de varzim' },
			IBAN: 22334455,
			pw: 'test1',
		};

		const result = deepCompareKeysIsSupersetOf(obj1, obj2);
		expect(result).toBe(true);
	});

	it('should return false for an empty obj1 and non-empty obj2', () => {
		const obj1 = {};
		const obj2 = { name: 'Jonas', age: 30 };

		const result = deepCompareKeysIsSupersetOf(obj1, obj2);
		expect(result).toBe(false);
	});

	it('should return true for two empty objects', () => {
		const obj1 = {};
		const obj2 = {};

		const result = deepCompareKeysIsSupersetOf(obj1, obj2);
		expect(result).toBe(true);
	});
});
