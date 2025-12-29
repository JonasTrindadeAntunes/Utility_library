import { describe, it, expect } from 'vitest';
import { deepCopyObject } from '../../objects/objects.ts';

describe('deepCopyObject', () => {
	it('should create a deep copy of an object', () => {
		const obj = { name: 'Jonas', age: 29, occupation: 'Developer', address: { city: 'Portugal', nif: 12345 } };
		const copiedObj = deepCopyObject(obj);

		// Copied object is not the same reference as the original
		expect(copiedObj).not.toBe(obj);

		// Deep copy has the same values as the original
		expect(copiedObj).toEqual(obj);

		// Nested object is also a new reference
		expect(copiedObj.address).not.toBe(obj.address);
		expect(copiedObj.address).toEqual(obj.address);
	});

	it('should handle an empty object correctly', () => {
		const obj = {};
		const copiedObj = deepCopyObject(obj);

		expect(copiedObj).not.toBe(obj);
		expect(copiedObj).toEqual({});
	});

	it('should correctly copy objects with arrays', () => {
		const obj = { name: 'Jonas', skills: ['JavaScript', 'TypeScript'] };
		const copiedObj = deepCopyObject(obj);

		expect(copiedObj.skills).not.toBe(obj.skills);
		expect(copiedObj.skills).toEqual(obj.skills);
	});
});
