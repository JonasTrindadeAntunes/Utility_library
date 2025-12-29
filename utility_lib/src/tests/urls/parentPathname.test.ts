import { describe, it, expect } from 'vitest';
import { parentPathname } from '../../urls/urls.ts';

describe('parentPathname', () => {
	it('should return an empty string for a root URL', () => {
		expect(parentPathname('https://www.example.com')).toBe('');
	});

	it('should return an empty string for a single path segment', () => {
		expect(parentPathname('https://www.example.com/page')).toBe('');
	});

	it('should return "/page" for a two-level path', () => {
		expect(parentPathname('https://www.example.com/page/subpage')).toBe('/page');
	});

	it('should return "/page/subpage" for a three-level path', () => {
		expect(parentPathname('https://www.example.com/page/subpage/subsubpage')).toBe('/page/subpage');
	});

	it('should return an empty string for a non-URL string', () => {
		expect(parentPathname('page/subpage/')).toBe('');
	});

	it('should return an empty string for an invalid URL string', () => {
		expect(parentPathname('not a url')).toBe('');
	});
});
