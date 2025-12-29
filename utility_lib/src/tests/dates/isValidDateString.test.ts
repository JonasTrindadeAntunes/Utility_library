import { describe, it, expect } from 'vitest';
import { isValidDateString } from '../../dates/dates';

describe('isValidDateString', () => {
	it('should return true for a valid date string (YYYY-MM-DD)', () => {
		expect(isValidDateString('2025-04-22')).toBe(true);
	});

	it('should return true for a valid date string (MM/DD/YYYY)', () => {
		expect(isValidDateString('04/22/2025')).toBe(true);
	});

	it('should return false for an invalid date string', () => {
		expect(isValidDateString('invalid-date')).toBe(false);
	});

	it('should return true for a valid ISO 8601 date string with time', () => {
		expect(isValidDateString('2025-04-22T14:30:00')).toBe(true);
	});

	it('should return false for an invalid date string with incorrect format', () => {
		expect(isValidDateString('2025/04/22T14:30:00')).toBe(false);
	});

	it('should return false for an empty string', () => {
		expect(isValidDateString('')).toBe(false);
	});
});
