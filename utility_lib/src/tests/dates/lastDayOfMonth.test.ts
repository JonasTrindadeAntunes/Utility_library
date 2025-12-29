import { describe, it, expect } from 'vitest';
import { lastDayOfMonth } from '../../dates/dates';

describe('lastDayOfMonth', () => {
	// Test for local time
	it('should return the last day of the same month in local time', () => {
		const input = new Date('2025-04-22T14:30:00');
		const result = lastDayOfMonth(input) as Date;

		expect(result.getFullYear()).toBe(2025);
		expect(result.getMonth()).toBe(3); // April
		expect(result.getDate()).toBe(30);
		expect(result.getHours()).toBe(0);
		expect(result.getMinutes()).toBe(0);
		expect(result.getSeconds()).toBe(0);
		expect(result.getMilliseconds()).toBe(0);
	});

	it('should correctly handle months with 31 days', () => {
		const input = new Date('2025-07-15');
		const result = lastDayOfMonth(input) as Date;
		expect(result.getDate()).toBe(31);
	});

	it('should correctly handle February in a leap year', () => {
		const input = new Date('2024-02-10');
		const result = lastDayOfMonth(input) as Date;
		expect(result.getDate()).toBe(29);
	});

	it('should return false for invalid input', () => {
		const result = lastDayOfMonth(new Date('invalid-date'));
		expect(result).toBe(false);
	});

	it('should not mutate the original date', () => {
		const original = new Date('2025-04-22T14:30:00');
		const copy = new Date(original.getTime());
		lastDayOfMonth(original);
		expect(original.getTime()).toBe(copy.getTime());
	});

	// Test for UTC time
	it('should return the last day of the month in UTC', () => {
		const input = new Date('2025-04-22T14:30:00');
		const result = lastDayOfMonth(input, true) as Date;

		expect(result.getUTCFullYear()).toBe(2025);
		expect(result.getUTCMonth()).toBe(3); // April
		expect(result.getUTCDate()).toBe(30);
		expect(result.getUTCHours()).toBe(0);
		expect(result.getUTCMinutes()).toBe(0);
		expect(result.getUTCSeconds()).toBe(0);
		expect(result.getUTCMilliseconds()).toBe(0);
	});

	it('should handle February in non-leap years (UTC)', () => {
		const input = new Date('2025-02-10');
		const result = lastDayOfMonth(input, true) as Date;
		expect(result.getUTCDate()).toBe(28);
	});

	it('should handle February in leap years (UTC)', () => {
		const input = new Date('2024-02-01');
		const result = lastDayOfMonth(input, true) as Date;
		expect(result.getUTCDate()).toBe(29);
	});
});
