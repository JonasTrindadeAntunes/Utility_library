import { describe, it, expect } from 'vitest';
import { isObjectEmpty } from '../../objects/objects.ts';

describe('isObjectEmpty function tests', () => {
	it('should return true for an empty object', () => {
		const obj1 = {};
		expect(isObjectEmpty(obj1)).toBe(true);
	});

	it('should return false for an object with properties', () => {
		const obj2 = { name: 'Jonas', age: 29, occupation: 'Developer' };
		expect(isObjectEmpty(obj2)).toBe(false);
	});

	it('should return false for an object with properties', () => {
		const obj3 = { name: 'Joao', age: 30, occupation: 'Developer', city: 'Porto' };
		expect(isObjectEmpty(obj3)).toBe(false);
	});
});
