import { describe, it, expect } from 'vitest';
import { groupByKeyObjects } from '../../objects/objects.ts';

describe('groupByKeyObjects', () => {
	const obj1 = [
		{ name: 'Jonas', age: 29, occupation: 'Developer' },
		{ name: 'Jonas', age: 29, occupation: 'Designer' },
		{ name: 'Jonas', age: 29, occupation: 'Developer' },
		{ name: 'Jonas', age: 29, occupation: 'Designer' },
		{ name: 'Jonas', age: 29, occupation: 'Developer' },
		{ name: 'Jonas1', age: 29, occupation: 'Designer' },
		{ name: 'Jonas2', age: 29, occupation: 'Developer' },
		{ name: 'Jonas3', age: 30, occupation: 'Designer' },
		{ name: 'Jonas4', age: 30, occupation: 'Developer' },
		{ name: 'Joao', age: 30, occupation: 'Designer' },
		{ name: 'Joao', age: 30, occupation: 'Developer' },
		{ name: 'Joao', age: 30, occupation: 'Designer' },
		{ name: 'Joao', age: 30, occupation: 'Developer' },
		{ name: 'Joao1', age: 30, occupation: 'Developer' },
		{ name: 'Joao2', age: 30, occupation: 'Designer' },
		{ name: 'Joao3', age: 30, occupation: 'Developer' },
		{ name: 'Joao4', age: 30, occupation: 'Designer' },
	];

	it('should group objects by occupation', () => {
		const result = groupByKeyObjects(obj1, 'occupation');

		expect(result).toHaveProperty('Developer');
		expect(result).toHaveProperty('Designer');

		expect(result['Developer']).toEqual([
			{ name: 'Jonas', age: 29, occupation: 'Developer' },
			{ name: 'Jonas', age: 29, occupation: 'Developer' },
			{ name: 'Jonas', age: 29, occupation: 'Developer' },
			{ name: 'Jonas2', age: 29, occupation: 'Developer' },
			{ name: 'Jonas4', age: 30, occupation: 'Developer' },
			{ name: 'Joao', age: 30, occupation: 'Developer' },
			{ name: 'Joao', age: 30, occupation: 'Developer' },
			{ name: 'Joao1', age: 30, occupation: 'Developer' },
			{ name: 'Joao3', age: 30, occupation: 'Developer' },
		]);

		expect(result['Designer']).toEqual([
			{ name: 'Jonas', age: 29, occupation: 'Designer' },
			{ name: 'Jonas', age: 29, occupation: 'Designer' },
			{ name: 'Jonas1', age: 29, occupation: 'Designer' },
			{ name: 'Jonas3', age: 30, occupation: 'Designer' },
			{ name: 'Joao', age: 30, occupation: 'Designer' },
			{ name: 'Joao', age: 30, occupation: 'Designer' },
			{ name: 'Joao2', age: 30, occupation: 'Designer' },
			{ name: 'Joao4', age: 30, occupation: 'Designer' },
		]);
	});

	it('should return an empty object when no objects are passed', () => {
		const result = groupByKeyObjects([], 'occupation');
		expect(result).toEqual({});
	});

	it('should return an empty object when objects do not contain the specified key', () => {
		const objWithoutKey = [
			{ name: 'Jonas', age: 29 },
			{ name: 'Joao', age: 30 },
		];
		const result = groupByKeyObjects(objWithoutKey, 'occupation' as 'name');
		expect(result).toEqual({});
	});
});
