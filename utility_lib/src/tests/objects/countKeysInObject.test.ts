import { describe, it, expect } from 'vitest';
import { countKeysInObject } from '../../objects/objects.ts';

describe('countKeysInObject function tests', () => {
	it('should return 0 for an empty object', () => {
		const obj1 = {};
		expect(countKeysInObject(obj1)).toBe(0);
	});

	it('should return 3 for an object with 3 keys', () => {
		const obj2 = { name: 'Jonas', age: 29, occupation: 'Developer' };
		expect(countKeysInObject(obj2)).toBe(3);
	});

	it('should return 4 for an object with 4 keys', () => {
		const obj3 = { name: 'Joao', age: 30, occupation: 'Developer', city: 'Porto' };
		expect(countKeysInObject(obj3)).toBe(4);
	});
});
