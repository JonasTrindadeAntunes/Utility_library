import { describe, it, expect } from 'vitest';
import { mergeTwoObjects } from '../../objects/objects.ts';

describe('mergeTwoObjects function tests', () => {
	it('should return the object merged', () => {
		const obj = { name: 'Jonas', age: 29, occupation: 'Developer' };
		const obj1 = { name: 'Joao', age: 30, occupation: 'Developer', city: 'Porto' };
		expect(mergeTwoObjects(obj, obj1)).toStrictEqual({ name: 'Joao', age: 30, occupation: 'Developer', city: 'Porto' });
	});

	it('should return the object merged', () => {
		const obj = { name: 'Jonas', age: 29, occupation: 'Developer' };
		const obj1 = { name: 'Jonas', age: 28, occupation: 'Designer', nif: '1234567' };
		expect(mergeTwoObjects(obj, obj1)).toStrictEqual({ name: 'Jonas', age: 28, occupation: 'Designer', nif: '1234567' });
	});
});
