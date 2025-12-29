import { describe, it, expect } from 'vitest';
import { firstDayOfMonth } from '../../dates/dates';

describe('firstDayOfMonth', () => {
	// Test for local time
	it('should return the first day of the same month in local time', () => {
		const input = new Date('2025-04-22T14:30:00');
		const result = firstDayOfMonth(input) as Date;

		expect(result.getFullYear()).toBe(2025);
		expect(result.getMonth()).toBe(3); // April
		expect(result.getDate()).toBe(1);
		expect(result.getHours()).toBe(0);
		expect(result.getMinutes()).toBe(0);
		expect(result.getSeconds()).toBe(0);
		expect(result.getMilliseconds()).toBe(0);
	});

	// Test for UTC time (using utc=true)
	it('should return the first day of the month in UTC time', () => {
		const input = new Date('2025-04-22T14:30:00');
		const result = firstDayOfMonth(input, true) as Date;

		expect(result.getUTCFullYear()).toBe(2025);
		expect(result.getUTCMonth()).toBe(3); // April
		expect(result.getUTCDate()).toBe(1);
		expect(result.getUTCHours()).toBe(0);
		expect(result.getUTCMinutes()).toBe(0);
		expect(result.getUTCSeconds()).toBe(0);
		expect(result.getUTCMilliseconds()).toBe(0);
	});

	it('should not mutate the original date', () => {
		const original = new Date('2025-04-22T14:30:00');
		const copy = new Date(original.getTime());
		firstDayOfMonth(original);
		expect(original.getTime()).toBe(copy.getTime());
	});

	it('should return false for invalid input', () => {
		const result = firstDayOfMonth(new Date('invalid-date'));
		expect(result).toBe(false);
	});
});
