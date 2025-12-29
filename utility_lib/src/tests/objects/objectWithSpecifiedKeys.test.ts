import { describe, it, expect } from 'vitest';
import { objectWithSpecifiedKeys } from '../../objects/objects.ts';

describe('objectWithSpecifiedKeys function tests', () => {
	it('should return an object with the specified keys ', () => {
		const obj1 = { name: 'Jonas', age: 29, occupation: 'Developer' };
		expect(objectWithSpecifiedKeys(obj1, ['name', 'occupation'])).toStrictEqual({
			name: 'Jonas',
			occupation: 'Developer',
		});
	});

	it('should return an object with the specified keys', () => {
		const obj2 = { name: 'Joao', age: 30, occupation: 'Developer', city: 'Porto' };
		expect(objectWithSpecifiedKeys(obj2, ['city'])).toStrictEqual({ city: 'Porto' });
	});
});
