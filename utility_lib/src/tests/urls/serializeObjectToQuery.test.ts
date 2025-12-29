import { describe, it, expect } from 'vitest';
import { serializeObjectToQuery } from '../../urls/urls.ts';

describe('serializeObjectToQuery', () => {
	it('serializes flat object with string values', () => {
		const result = serializeObjectToQuery({
			user: 'Jonas',
			age: '30',
		});
		expect(result).toBe('user=Jonas&age=30');
	});

	it('serializes object with array values', () => {
		const result = serializeObjectToQuery({
			hobbies: ['gym', 'gaming'],
			occupation: ['developer', 'designer'],
		});
		expect(result).toBe('hobbies=gym&hobbies=gaming&occupation=developer&occupation=designer');
	});

	it('serializes mixed string and array values', () => {
		const result = serializeObjectToQuery({
			user: 'Jonas',
			age: '30',
			hobbies: ['gym', 'gaming'],
		});
		expect(result).toBe('user=Jonas&age=30&hobbies=gym&hobbies=gaming');
	});

	it('handles special characters with proper encoding', () => {
		const result = serializeObjectToQuery({
			query: 'a+b &c',
			tags: ['dev&ops', 'node.js'],
		});
		expect(result).toBe('query=a%2Bb%20%26c&tags=dev%26ops&tags=node.js');
	});

	it('returns empty string for empty object', () => {
		const result = serializeObjectToQuery({});
		expect(result).toBe('');
	});
});
