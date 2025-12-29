import { describe, it, expect } from 'vitest';
import { deepCompare } from '../../objects/objects';

describe('deepCompare', () => {
	it('should return true for same primitive values', () => {
		expect(deepCompare(42, 42)).toBe(true);
		expect(deepCompare('x', 'x')).toBe(true);
		expect(deepCompare(null, null)).toBe(true);
	});

	it('should return false for different primitive values', () => {
		expect(deepCompare(42, 43)).toBe(false);
		expect(deepCompare('x', 'y')).toBe(false);
		expect(deepCompare(null, undefined)).toBe(false);
	});

	it('should return true for deeply equal objects', () => {
		const obj1 = { a: 1, b: { c: 2 } };
		const obj2 = { a: 1, b: { c: 2 } };
		expect(deepCompare(obj1, obj2)).toBe(true);
	});

	it('should return false for objects with different keys or values', () => {
		const obj1 = { a: 1, b: 2 };
		const obj2 = { a: 1, b: 3 };
		expect(deepCompare(obj1, obj2)).toBe(false);
	});

	it('should return true for equal arrays', () => {
		const arr1 = [1, 2, 3];
		const arr2 = [1, 2, 3];
		expect(deepCompare(arr1, arr2)).toBe(true);
	});

	it('should return false for arrays with different elements', () => {
		const arr1 = [1, 2, 3];
		const arr2 = [1, 2, 4];
		expect(deepCompare(arr1, arr2)).toBe(false);
	});

	it('should return false for object vs array', () => {
		expect(deepCompare({ 0: 'a' }, ['a'])).toBe(false);
	});

	it('should handle nested arrays and objects', () => {
		const val1 = { a: [1, { b: 2 }] };
		const val2 = { a: [1, { b: 2 }] };
		expect(deepCompare(val1, val2)).toBe(true);
	});

	it('should return false for mismatched nested values', () => {
		const val1 = { a: [1, { b: 2 }] };
		const val2 = { a: [1, { b: 3 }] };
		expect(deepCompare(val1, val2)).toBe(false);
	});
});
