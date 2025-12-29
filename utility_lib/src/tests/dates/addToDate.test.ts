import { describe, it, expect } from 'vitest';
import { addToDate } from '../../dates/dates';

describe('addToDate (local time and UTC time)', () => {
	// Base date for testing
	const baseDate = new Date('2025-04-22T14:30:00'); // Local time
	const baseDateUTC = new Date('2025-04-22T14:30:00Z'); // UTC time

	// Tests for local time
	describe('Local time', () => {
		it('should add hours correctly', () => {
			const result = addToDate(baseDate, 5) as Date;
			const expected = new Date('2025-04-22T14:30:00');
			expect(result.getFullYear()).toBe(expected.getFullYear());
			expect(result.getMonth()).toBe(expected.getMonth());
			expect(result.getDate()).toBe(expected.getDate());
			expect(result.getHours()).toBe(expected.getHours());
			expect(result.getMinutes()).toBe(expected.getMinutes());
		});

		it('should add days correctly', () => {
			const result = addToDate(baseDate, 0, 0, 0, 10, 0, 0) as Date;
			const expected = new Date('2025-05-02T14:30:00');
			expect(result.toString()).toBe(expected.toString());
		});

		it('should add months correctly', () => {
			const result = addToDate(baseDate, 0, 0, 0, 0, 2, 0) as Date;
			const expected = new Date('2025-06-22T14:30:00');
			expect(result.toString()).toBe(expected.toString());
		});

		it('should add hours, days, and months together correctly', () => {
			const result = addToDate(baseDate, 0, 0, 3, 7, 1, 0) as Date;
			const expected = new Date('2025-05-29T17:30:00');
			expect(result.toString()).toBe(expected.toString());
		});

		it('should return false for invalid date', () => {
			const result = addToDate(new Date('invalid-date'), 1, 2, 3);
			expect(result).toBe(false);
		});

		it('should not mutate the original date', () => {
			const original = new Date(baseDate);
			addToDate(original, 1, 1, 1);
			expect(original.toString()).toBe(baseDate.toString());
		});
	});

	// Tests for UTC time
	describe('UTC time', () => {
		it('should add hours correctly in UTC', () => {
			const result = addToDate(baseDateUTC, 0, 0, 5, 0, 0, 0, true) as Date;
			const expected = new Date('2025-04-22T19:30:00Z');
			expect(result.toISOString()).toBe(expected.toISOString());
		});

		it('should add days correctly in UTC', () => {
			const result = addToDate(baseDateUTC, 0, 0, 0, 10, 0, 0, true) as Date;
			const expected = new Date('2025-05-02T14:30:00Z');
			expect(result.toISOString()).toBe(expected.toISOString());
		});

		it('should add months correctly in UTC', () => {
			const result = addToDate(baseDateUTC, 0, 0, 0, 0, 2, 0, true) as Date;
			const expected = new Date('2025-06-22T14:30:00Z');
			expect(result.toISOString()).toBe(expected.toISOString());
		});

		it('should add hours, days, and months together correctly in UTC', () => {
			const result = addToDate(baseDateUTC, 0, 0, 3, 7, 1, 0, true) as Date;
			const expected = new Date('2025-05-29T17:30:00Z');
			expect(result.toISOString()).toBe(expected.toISOString());
		});

		it('should return false for invalid UTC date', () => {
			const result = addToDate(new Date('invalid-date'), 0, 0, 0, 1, 1, 1, true);
			expect(result).toBe(false);
		});

		it('should return false for invalid UTC input types', () => {
			// @ts-expect-error - intentionally wrong input
			const result = addToDate(baseDateUTC, '5', 1, 1, true);
			expect(result).toBe(false);
		});

		it('should handle leap year date correctly in UTC', () => {
			const result = addToDate(new Date('2024-02-29T08:00:00Z'), 0, 0, 0, 0, 1, 0, true) as Date;
			const expected = new Date('2024-03-29T08:00:00Z');
			expect(result.toISOString()).toBe(expected.toISOString());
		});

		it('should not mutate the original UTC date', () => {
			const copy = new Date(baseDateUTC);
			addToDate(copy, 0, 0, 2, 2, 2, 0, true);
			expect(copy.toISOString()).toBe(baseDateUTC.toISOString());
		});
	});
});
