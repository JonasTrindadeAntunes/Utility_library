import { describe, it, expect } from 'vitest';
import { subtractDays } from '../../dates/dates';

describe('subtractDays', () => {
	it('should subtract days correctly', () => {
		const date = new Date('2025-04-23T00:00:00');
		const result = subtractDays(date, 5) as Date;

		const expected = new Date('2025-04-18T00:00:00');
		expect(result.getFullYear()).toBe(expected.getFullYear());
		expect(result.getMonth()).toBe(expected.getMonth());
		expect(result.getDate()).toBe(expected.getDate());
		expect(result.getHours()).toBe(expected.getHours());
		expect(result.getMinutes()).toBe(expected.getMinutes());
	});

	it('should handle month rollover', () => {
		const date = new Date('2025-05-01T00:00:00');
		const result = subtractDays(date, 1) as Date;

		expect(result.getDate()).toBe(30);
		expect(result.getMonth()).toBe(3); // April
	});

	it('should handle leap years correctly', () => {
		const date = new Date('2024-03-01T00:00:00');
		const result = subtractDays(date, 1) as Date;

		expect(result.getDate()).toBe(29);
		expect(result.getMonth()).toBe(1);
	});

	it('should return false for invalid date', () => {
		expect(subtractDays(new Date('invalid'), 3)).toBe(false);
	});

	it('should return false for invalid days', () => {
		expect(subtractDays(new Date(), NaN)).toBe(false);
	});

	it('should not mutate the original date', () => {
		const original = new Date('2025-04-23T00:00:00');
		const originalCopy = new Date(original);
		subtractDays(originalCopy, 2);

		expect(originalCopy.getTime()).toBe(original.getTime());
	});
});
