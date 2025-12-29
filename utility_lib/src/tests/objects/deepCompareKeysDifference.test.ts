import { describe, it, expect } from 'vitest';
import { deepCompareKeysDifference } from '../../objects/objects';

describe('deepCompareKeysDifference', () => {
	it('should return the difference of keys from two flat objects', () => {
		const obj1 = { name: 'Jonas', age: 30 };
		const obj2 = { name: 'Jonas', city: 'Povoa' };

		const result = deepCompareKeysDifference(obj1, obj2);
		expect(result).toEqual(new Set(['age']));
	});

	it('should return the difference of keys from two nested objects', () => {
		const obj1 = {
			person: { name: 'Jonas', address: { city: 'Povoa de varzim', road: 'Penalves' } },
			IBAN: 22334455,
			pw: 'test1',
			email: 'aaa@gmail.com',
			job: 'developer',
			data: { email: 'bbb@gmail.com', job: 'designer' },
		};
		const obj2 = {
			person: { name: 'Jonas', address: { city: 'Povoa de varzim', road: 'Penalves' } },
			IBAN: 22334455,
			pw: 'test1',
		};

		const result = deepCompareKeysDifference(obj1, obj2);
		expect(result).toEqual(new Set(['email', 'job', 'data']));
	});

	it('should return the difference with duplicates allowed', () => {
		const obj1 = {
			person: { name: 'Jonas', address: { city: 'Povoa de varzim', road: 'Penalves' } },
			IBAN: 22334455,
			pw: 'test1',
			email: 'aaa@gmail.com',
			job: 'developer',
			data: { email: 'bbb@gmail.com', job: 'designer' },
		};
		const obj2 = {
			person: { name: 'Jonas', address: { city: 'Povoa de varzim', road: 'Penalves' } },
			IBAN: 22334455,
			pw: 'test1',
		};

		const result = deepCompareKeysDifference(obj1, obj2, true);
		expect(result).toEqual(['email', 'job', 'data', 'email', 'job']);
	});

	it('should return an empty set for objects with no unique keys', () => {
		const obj1 = { name: 'Jonas', age: 30 };
		const obj2 = { name: 'Jonas', age: 30 };

		const result = deepCompareKeysDifference(obj1, obj2);
		expect(result).toEqual(new Set());
	});

	it('should return an empty set for two empty objects', () => {
		const obj1 = {};
		const obj2 = {};

		const result = deepCompareKeysDifference(obj1, obj2);
		expect(result).toEqual(new Set());
	});

	it('should return an empty array if both objects are empty or invalid', () => {
		const obj1 = { name: 'Jonas' };
		const obj2 = {};

		const result = deepCompareKeysDifference(obj1, obj2);
		expect(result).toEqual(new Set(['name']));
	});
});
