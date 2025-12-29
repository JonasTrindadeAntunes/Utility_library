import { describe, it, expect } from 'vitest';
import { cleanObject } from '../../objects/objects.ts';

describe('cleanObject', () => {
	it('should remove keys with null values', () => {
		const obj = { name: 'Jonas', age: 29, occupation: null };
		const result = cleanObject(obj);
		expect(result).toEqual({ name: 'Jonas', age: 29 });
	});

	it('should remove keys with undefined values', () => {
		const obj = { name: 'Joao', age: 30, occupation: 'Developer', city: undefined };
		const result = cleanObject(obj);
		expect(result).toEqual({ name: 'Joao', age: 30, occupation: 'Developer' });
	});

	it('should return an empty object if all values are null or undefined', () => {
		const obj = { name: null, age: undefined };
		const result = cleanObject(obj);
		expect(result).toEqual({});
	});

	it('should return the same object if no values are null or undefined', () => {
		const obj = { name: 'Alice', age: 25, city: 'Paris' };
		const result = cleanObject(obj);
		expect(result).toEqual(obj);
	});

	it('should return an empty object if the input object is empty', () => {
		const obj = {};
		const result = cleanObject(obj);
		expect(result).toEqual({});
	});
});
