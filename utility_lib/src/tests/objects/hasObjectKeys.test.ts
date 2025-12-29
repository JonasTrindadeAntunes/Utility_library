import { describe, it, expect } from 'vitest';
import { hasObjectKeys } from '../../objects/objects.ts';

describe('hasObjectKeys', () => {
	it('should return true if all keys from the array exist in the object', () => {
		const obj1 = { name: 'Jonas', age: 29, occupation: 'Developer' };
		const result = hasObjectKeys(obj1, ['name', 'occupation']);
		expect(result).toBe(true);
	});

	it('should return false if a key from the array does not exist in the object', () => {
		const obj2 = { name: 'Joao', age: 30, occupation: 'Developer', city: 'Porto' };
		const result = hasObjectKeys(obj2, ['nonexistence']);
		expect(result).toBe(false);
	});

	it('should return true if all keys from the Set exist in the object', () => {
		const obj1 = { name: 'Jonas', age: 29, occupation: 'Developer' };
		const propsSet = new Set(['name', 'occupation']);
		const result = hasObjectKeys(obj1, propsSet);
		expect(result).toBe(true);
	});

	it('should return false if a key from the Set does not exist in the object', () => {
		const obj2 = { name: 'Joao', age: 30, occupation: 'Developer', city: 'Porto' };
		const propsSet = new Set(['name', 'nonexistent']);
		const result = hasObjectKeys(obj2, propsSet);
		expect(result).toBe(false);
	});

	it('should return false if no keys are provided in array or Set', () => {
		const obj2 = { name: 'Joao', age: 30, occupation: 'Developer', city: 'Porto' };
		const result = hasObjectKeys(obj2, []);
		expect(result).toBe(false);
	});

	it('should return false if the object is empty and no keys are provided', () => {
		const obj = {};
		const result = hasObjectKeys(obj, []);
		expect(result).toBe(false);
	});

	it('should return false if a key from the array is missing in the object', () => {
		const obj = { name: 'Jonas', age: 29, occupation: 'Developer' };
		const result = hasObjectKeys(obj, ['name', 'city']);
		expect(result).toBe(false);
	});

	it('should return true if all keys from the Set exist in the object', () => {
		const obj = { name: 'Jonas', age: 29, occupation: 'Developer', city: 'Porto' };
		const propsSet = new Set(['name', 'occupation']);
		const result = hasObjectKeys(obj, propsSet);
		expect(result).toBe(true);
	});

	it('should return false if a key in the Set is missing in the object', () => {
		const obj = { name: 'Jonas', age: 29, occupation: 'Developer' };
		const propsSet = new Set(['name', 'city']);
		const result = hasObjectKeys(obj, propsSet);
		expect(result).toBe(false);
	});
});
