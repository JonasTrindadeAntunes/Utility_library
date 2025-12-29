import { describe, it, expect } from 'vitest';
import { isValidISODateString } from '../../dates/dates';

describe('isValidISODateString', () => {
	it('should return true for a valid ISO 8601 date string (YYYY-MM-DD)', () => {
		expect(isValidISODateString('2025-04-22')).toBe(true);
	});

	it('should return true for a valid ISO 8601 date string with time (YYYY-MM-DDTHH:mm:ss)', () => {
		expect(isValidISODateString('2025-04-22T14:30:00')).toBe(true);
	});

	it('should return true for a valid ISO 8601 date string with milliseconds (YYYY-MM-DDTHH:mm:ss.sss)', () => {
		expect(isValidISODateString('2025-04-22T14:30:00.123')).toBe(true);
	});

	it('should return true for a valid ISO 8601 date string with Zulu time (YYYY-MM-DDTHH:mm:ssZ)', () => {
		expect(isValidISODateString('2025-04-22T14:30:00Z')).toBe(true);
	});

	it('should return true for a valid ISO 8601 date string with timezone offset (YYYY-MM-DDTHH:mm:ss±HH:MM)', () => {
		expect(isValidISODateString('2025-04-22T14:30:00+03:00')).toBe(true);
	});

	it('should return true for a valid ISO 8601 date string with milliseconds and timezone offset (YYYY-MM-DDTHH:mm:ss.sss±HH:MM)', () => {
		expect(isValidISODateString('2025-04-22T14:30:00.123-05:30')).toBe(true);
	});

	it('should return false for an invalid ISO 8601 date string with incorrect format', () => {
		expect(isValidISODateString('2025/04/22T14:30:00')).toBe(false);
	});

	it('should return false for an empty string', () => {
		expect(isValidISODateString('')).toBe(false);
	});

	it('should return false for an invalid ISO 8601 date string (with unsupported character)', () => {
		expect(isValidISODateString('2025-04-22T14:30:00$')).toBe(false);
	});
});
