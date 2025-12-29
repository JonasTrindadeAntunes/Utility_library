import { describe, it, expect } from 'vitest';
import { isLeapYear } from '../../dates/dates.ts';

describe('isLeapYear', () => {
	it('returns false for an empty string', () => {
		expect(isLeapYear('')).toBe(false);
	});

	it('returns true for a valid date string representing a leap year', () => {
		expect(isLeapYear('12-01-2024')).toBe(true);
	});

	it('returns true for a Date object representing a leap year', () => {
		expect(isLeapYear(new Date('12-07-2024'))).toBe(true);
	});

	it('returns false for a Date object representing a non-leap year', () => {
		expect(isLeapYear(new Date('12-07-2025'))).toBe(false);
	});

	it('returns true for a leap year string', () => {
		expect(isLeapYear('2016')).toBe(true);
	});

	it('returns true for a leap year string', () => {
		expect(isLeapYear('2024')).toBe(true);
	});

	it('returns true for a leap year string', () => {
		expect(isLeapYear('2032')).toBe(true);
	});

	it('returns false for a non-leap year string', () => {
		expect(isLeapYear('2022')).toBe(false);
	});

	it('returns false for a non-leap year string', () => {
		expect(isLeapYear('2025')).toBe(false);
	});

	it('returns false for a non-leap year string', () => {
		expect(isLeapYear('2027')).toBe(false);
	});

	it('returns true for a leap year number', () => {
		expect(isLeapYear(2016)).toBe(true);
	});

	it('returns true for a leap year number', () => {
		expect(isLeapYear(2024)).toBe(true);
	});

	it('returns true for a leap year number', () => {
		expect(isLeapYear(2032)).toBe(true);
	});

	it('returns false for a non-leap year number', () => {
		expect(isLeapYear(2022)).toBe(false);
	});

	it('returns false for a non-leap year number', () => {
		expect(isLeapYear(2025)).toBe(false);
	});

	it('returns false for a non-leap year number', () => {
		expect(isLeapYear(2027)).toBe(false);
	});
});
