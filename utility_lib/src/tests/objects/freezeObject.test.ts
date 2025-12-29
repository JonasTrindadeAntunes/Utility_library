import { describe, it, expect } from 'vitest';
import { freezeObject } from '../../objects/objects.ts';

describe('freezeObject', () => {
	it('should freeze a non-empty object and return true', () => {
		const obj = { name: 'Jonas', age: 29 };
		const result = freezeObject(obj);
		expect(Object.isFrozen(obj)).toBe(true);
		expect(result).toBe(obj);
	});

	it('should return an empty frozen object if an empty object is passed', () => {
		const obj = {};
		const result = freezeObject(obj);
		expect(Object.isFrozen(obj)).toBe(true);
		expect(result).toEqual({});
	});

	it('should prevent modifications to a frozen object', () => {
		const obj = { name: 'Joao', age: 30, occupation: 'Developer' };
		freezeObject(obj);
		expect(() => (obj.name = 'Jonas')).toThrow();
		expect(() => (obj.age = 35)).toThrow();
		expect(obj).toEqual({ name: 'Joao', age: 30, occupation: 'Developer' });
	});
});
