import { describe, it, expect } from 'vitest';
import { parseURLToObject } from '../../urls/urls.ts';

describe('parseURLToObject', () => {
	it('parses single query parameters correctly', () => {
		const result = parseURLToObject<{ param_1: string; x: string; y: string[] }>(
			'https://www.test.org/?param_1=val_1&x=7&y=9&y=10'
		);
		expect(result).toEqual({
			param_1: 'val_1',
			x: '7',
			y: ['9', '10'],
		});
	});

	it('parses multiple keys with repeated values', () => {
		const result = parseURLToObject<{
			user: string;
			age: string;
			hobbies: string;
			occupation: string[];
		}>('https://example.com/?user=Jonas&age=30&hobbies=gaming&occupation=developer&occupation=designer');
		expect(result).toEqual({
			user: 'Jonas',
			age: '30',
			hobbies: 'gaming',
			occupation: ['developer', 'designer'],
		});
	});

	it('works with a URL object input', () => {
		const url = new URL('https://site.com/?a=1&a=2&b=3');
		const result = parseURLToObject<{ a: string[]; b: string }>(url);
		expect(result).toEqual({
			a: ['1', '2'],
			b: '3',
		});
	});

	it('returns an empty object for URLs with no query params', () => {
		const result = parseURLToObject<{}>('https://example.com/');
		expect(result).toEqual({});
	});

	it('handles keys with single and multiple occurrences', () => {
		const result = parseURLToObject<{ foo: string; bar: string[] }>('https://test.com/?foo=1&bar=2&bar=3');
		expect(result).toEqual({
			foo: '1',
			bar: ['2', '3'],
		});
	});
});
