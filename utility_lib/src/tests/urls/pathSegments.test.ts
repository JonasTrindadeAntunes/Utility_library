import { describe, it, expect } from 'vitest';
import { pathSegments } from '../../urls/urls.ts';

describe('pathSegments', () => {
	it('should return an empty array for a URL with no path segments', () => {
		expect(pathSegments('https://example.com')).toEqual([]);
	});

	it('should return a single path segment', () => {
		expect(pathSegments('https://example.com/page')).toEqual(['page']);
	});

	it('should return multiple path segments', () => {
		expect(pathSegments('https://example.com/page/subpage')).toEqual(['page', 'subpage']);
	});

	it('should return multiple path segments for deeper paths', () => {
		expect(pathSegments('https://example.com/page/subpage/subsubpage')).toEqual(['page', 'subpage', 'subsubpage']);
	});

	it('should return an empty array for an invalid URL', () => {
		expect(pathSegments('invalid-url')).toStrictEqual([]);
	});
});
