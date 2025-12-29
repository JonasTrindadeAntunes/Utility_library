import { describe, it, expect } from 'vitest';
import { addQueryParam } from '../../urls/urls.ts';

describe('addQueryParam', () => {
	it('should add a new query parameter to the URL', () => {
		const result = addQueryParam('https://example.com/?user=Jonas&age=30', 'hobbies', 'gaming');
		expect(result).toBe('https://example.com/?user=Jonas&age=30&hobbies=gaming');
	});

	it('should update an existing query parameter value in the URL', () => {
		const result = addQueryParam('https://example.com/?user=Jonas&age=30&hobbies=gaming', 'age', '31');
		expect(result).toBe('https://example.com/?user=Jonas&age=31&hobbies=gaming');
	});

	it('should update the value of a duplicate query parameter in the URL', () => {
		const result = addQueryParam(
			'https://example.com/?user=Jonas&age=30&hobbies=gaming&occupation=developer&occupation=designer',
			'occupation',
			'manager'
		);
		expect(result).toBe('https://example.com/?user=Jonas&age=30&hobbies=gaming&occupation=manager');
	});

	it('should return false for an invalid URL', () => {
		const result = addQueryParam('not-a-url', 'user', 'Jonas');
		expect(result).toBe('');
	});

	it('should add multiple query parameters', () => {
		const result = addQueryParam('https://example.com/', 'user', 'Jonas');
		const updatedResult = addQueryParam(result as string, 'age', '30');
		expect(updatedResult).toBe('https://example.com/?user=Jonas&age=30');
	});

	it('should handle empty query parameters correctly', () => {
		const result = addQueryParam('https://example.com/', '', 'value');
		expect(result).toBe('https://example.com/?=value');
	});

	it('should handle URLs with no query parameters', () => {
		const result = addQueryParam('https://example.com/', 'newParam', 'test');
		expect(result).toBe('https://example.com/?newParam=test');
	});
});
