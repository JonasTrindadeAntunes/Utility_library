import { describe, it, expect } from 'vitest';
import { renameKeysOfObject } from '../../objects/objects.ts';

describe('renameKeysOfObject function tests', () => {
	it('should return original object whose keys should be renamed.', () => {
		const obj = { name: 'Jonas', age: 29, occupation: 'Developer' };
		const newKeys = { name: 'fullName', age: 'yearsOld' };
		expect(renameKeysOfObject(obj, newKeys)).toStrictEqual({ occupation: 'Developer', fullName: 'Jonas', yearsOld: 29 });
	});
});
