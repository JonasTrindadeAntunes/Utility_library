import { describe, it, expect } from 'vitest';
import { removePropertiesFromObject } from '../../objects/objects.ts';

describe('removePropertiesFromObject', () => {
	it('should remove specified properties using an array', () => {
		const obj1 = { name: 'Jonas', age: 29, occupation: 'Developer' };
		const result = removePropertiesFromObject(obj1, ['name', 'occupation']);
		expect(result).toEqual({ age: 29 });
	});

	it('should remove specified properties using an array', () => {
		const obj2 = { name: 'Joao', age: 30, occupation: 'Developer', city: 'Porto' };
		const result = removePropertiesFromObject(obj2, ['city']);
		expect(result).toEqual({ name: 'Joao', age: 30, occupation: 'Developer' });
	});

	it('should prioritize remove prop age', () => {
		const obj = { name: 'Jonas', age: 29, occupation: 'Developer', city: 'Porto' };
		const result = removePropertiesFromObject(obj, ['age']);
		expect(result).toEqual({ name: 'Jonas', occupation: 'Developer', city: 'Porto' });
	});
});
