import { describe, it, expect } from 'vitest';
import { isSecureUrl } from '../../urls/urls.ts';

describe('isSecureUrl', () => {
	it('should return true for a valid https URL', () => {
		expect(isSecureUrl('https://example.com')).toBe(true);
	});

	it('should return false for a valid http URL', () => {
		expect(isSecureUrl('http://example.com')).toBe(false);
	});

	it('should return false for a URL with a different protocol (ftp)', () => {
		expect(isSecureUrl('ftp://example.com')).toBe(false);
	});

	it('should return false for an invalid URL string', () => {
		expect(isSecureUrl('not-a-url')).toBe(false);
	});

	it('should return false for an empty string', () => {
		expect(isSecureUrl('')).toBe(false);
	});

	it('should return true for a secure URL with port and path', () => {
		expect(isSecureUrl('https://example.com:443/path')).toBe(true);
	});
});
