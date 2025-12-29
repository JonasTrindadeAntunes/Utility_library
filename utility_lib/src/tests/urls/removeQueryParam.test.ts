import { describe, it, expect } from 'vitest';
import { removeQueryParam } from '../../urls/urls.ts';

describe('removeQueryParam', () => {
	const url = 'https://example.com/?user=Jonas&age=30&hobbies=gaming&occupation=developer&occupation=designer';

	it('removes a single query parameter', () => {
		const result = removeQueryParam(url, 'user');
		expect(result).toBe('https://example.com/?age=30&hobbies=gaming&occupation=developer&occupation=designer');
	});

	it('removes a parameter with multiple values', () => {
		const result = removeQueryParam(url, 'occupation');
		expect(result).toBe('https://example.com/?user=Jonas&age=30&hobbies=gaming');
	});

	it('returns original URL if key not found', () => {
		const result = removeQueryParam(url, 'nonexistent');
		expect(result).toBe(url);
	});

	it('returns false for an invalid URL', () => {
		const result = removeQueryParam('not-a-url', 'user');
		expect(result).toBe('');
	});
});
